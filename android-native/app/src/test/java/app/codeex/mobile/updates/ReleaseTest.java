package app.codeex.mobile.updates;

import java.net.URL;
import org.json.JSONArray;
import org.junit.Test;
import static org.junit.Assert.*;

public class ReleaseTest {
    @Test public void androidOnly() throws Exception {
        String rows = "[{tag_name:'windows-v7.1',prerelease:false},{tag_name:'v6.0',prerelease:true}," +
            "{tag_name:'v3.10',prerelease:false},{tag_name:'v3.9',prerelease:false}]";
        JSONArray list = new JSONArray(rows);
        for (int i=0;i<list.length();i++)
            list.getJSONObject(i).put("assets", new JSONArray("[{name:'codeex-update.json'}]"));
        assertEquals("v3.10",Release.select(list).getString("tag_name"));
        list.getJSONObject(2).put("assets",new JSONArray());
        assertEquals("v3.9",Release.select(list).getString("tag_name"));
        list.getJSONObject(3).put("draft",true);
        assertNull(Release.select(list));
    }

    @Test public void onlyGitee() throws Exception {
        assertEquals("https://gitee.com/sinsimito/codeex-updates/releases/download/v3.10/codeex-update.json",
                Release.asset(UpdateJob.DEFAULT_REPO,"v3.10","codeex-update.json"));
        assertTrue(Release.permitted(new URL("https://foruda.gitee.com/attach_file/file")));
        for (String host : new String[]{"https://github.com", "https://gitee.com.example.org",
                "http://gitee.com", "https://user@gitee.com", "https://gitee.com:444"})
            assertFalse(Release.permitted(new URL(host)));
        assertThrows(Release.Problem.class, () -> Release.repository("https://github.com/owner/repo"));
        assertThrows(Release.Problem.class, () -> Release.repository("owner/.."));
    }
}
