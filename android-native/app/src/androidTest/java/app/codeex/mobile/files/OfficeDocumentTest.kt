package app.codeex.mobile.files

import android.graphics.Bitmap
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith
import java.io.ByteArrayOutputStream
import java.io.File
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream

@RunWith(AndroidJUnit4::class)
class OfficeDocumentTest {
    private fun sample(suffix: String,entries: Map<String,Any>,read: (File) -> Unit) {
        val app = InstrumentationRegistry.getInstrumentation().targetContext
        val file = File.createTempFile("sample-","."+suffix,app.cacheDir)
        try {
            ZipOutputStream(file.outputStream()).use { zip ->
                for ((path,body) in entries) {
                    zip.putNextEntry(ZipEntry(path))
                    zip.write(if (body is ByteArray) body else body.toString().toByteArray())
                    zip.closeEntry()
                }
            }
            read(file)
        } finally { file.delete() }
    }

    @Test fun wordKeepsTextTablesAndEmbeddedPictures() {
        val picture = ByteArrayOutputStream().apply {
            Bitmap.createBitmap(32,16,Bitmap.Config.ARGB_8888).compress(Bitmap.CompressFormat.PNG,100,this)
        }.toByteArray()
        sample("docx",mapOf(
            "word/_rels/document.xml.rels" to """
                <Relationships>
                <Relationship Id="external" TargetMode="External" Target="https://example.invalid/a"/>
                <Relationship Id="image" Target="media/picture.png"/>
                </Relationships>""".trimIndent(),
            "word/document.xml" to """
                <document xmlns:w="test" xmlns:r="refs"><w:body>
                <w:p><w:r><w:rPr><w:b/></w:rPr><w:t>标题</w:t></w:r></w:p>
                <w:p><w:r><w:drawing><extent cx="64" cy="32"/><blip r:embed="image"/></w:drawing></w:r></w:p>
                <w:tbl><w:tr><w:tc><w:p><w:r><w:t>时间</w:t></w:r></w:p></w:tc></w:tr></w:tbl>
                </w:body></document>""".trimIndent(),
            "word/media/picture.png" to picture
        )) { file ->
            val groups=(OfficeReader.load(file) as WordDocument).sections
            assertEquals(3,groups.size)
            assertTrue((groups[0] as Paragraph).runs.single().bold)
            assertEquals("时间",(groups[2] as WordTable).rows.single().single())
            OfficePackage(file).use { pack ->
                val links=pack.references("word/document.xml")
                assertEquals(setOf("image"),links.keys)
                val bitmap = pack.image((groups[1] as Picture).asset)
                assertEquals(32,bitmap?.width)
                assertEquals(16,bitmap?.height)
            }
        }
    }

    @Test fun spreadsheetUsesSharedTextSparseCoordinatesAndCachedResults() {
        sample("xlsx",mapOf(
            "xl/sharedStrings.xml" to "<sst><si><r><t>工</t></r><r><t>作</t></r></si></sst>",
            "xl/worksheets/sheet1.xml" to """
                <worksheet><sheetData>
                  <row r="4"><c r="C4" t="s"><v>0</v></c><c r="F4"><f>SUM(A1:B2)</f><v>65</v></c></row>
                </sheetData><mergeCells><mergeCell ref="C4:D4"/></mergeCells></worksheet>
            """.trimIndent()
        )) { file ->
            val sheet=(OfficeReader.load(file) as Workbook).sheets.single()
            assertEquals(6,sheet.columns)
            assertEquals("工作",sheet.cells[3]?.get(2)?.value)
            assertEquals(3,sheet.merged[3]?.get(2))
            assertEquals("65",sheet.cells[3]?.get(5)?.value)
            assertEquals("SUM(A1:B2)",sheet.cells[3]?.get(5)?.formula)
            assertEquals("45%",displayCell("0.45","0%",false))
            assertEquals("2026-12-31",displayCell("46387","yyyy-MM-dd",false))
        }
    }

    @Test fun presentationKeepsShapeGeometryAndSlideOrder() {
        sample("pptx",mapOf(
            "ppt/presentation.xml" to """<p xmlns:r="refs"><sldIdLst><sldId id="1" r:id="second"/><sldId id="3" r:id="first"/></sldIdLst><sldSz cx="1600" cy="900"/></p>""",
            "ppt/_rels/presentation.xml.rels" to """<r><Relationship Id="first" Target="slides/slide1.xml"/><Relationship Id="second" Target="slides/slide2.xml"/></r>""",
            "ppt/slides/slide1.xml" to "<sld><cSld><spTree/></cSld></sld>",
            "ppt/slides/slide2.xml" to """
                <sld><cSld><spTree><sp><spPr><xfrm><off x="400" y="90"/><ext cx="800" cy="45"/></xfrm></spPr>
                <txBody><p><r><t>议程</t></r></p></txBody></sp></spTree></cSld></sld>
            """.trimIndent()
        )) { file ->
            val deck=OfficeReader.load(file) as SlideDeck
            assertEquals(2,deck.pages.size)
            val item = deck.pages.first().items.single()
            assertEquals("议程",item.text)
            assertEquals(.25f,item.left,.001f)
            assertEquals(.50f,item.width,.001f)
        }
    }
}
