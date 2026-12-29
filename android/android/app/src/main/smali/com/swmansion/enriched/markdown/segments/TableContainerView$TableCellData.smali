.class final Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/segments/TableContainerView;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "TableCellData"
.end annotation


# instance fields
.field private final alignment:Landroid/text/Layout$Alignment;

.field private final attributedText:Landroid/text/Spannable;

.field private final isHeader:Z

.field private final markdownText:Ljava/lang/String;

.field private final plainText:Ljava/lang/String;


# direct methods
.method public constructor <init>(Landroid/text/Spannable;Ljava/lang/String;Ljava/lang/String;ZLandroid/text/Layout$Alignment;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->attributedText:Landroid/text/Spannable;

    .line 17
    .line 18
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->plainText:Ljava/lang/String;

    .line 19
    .line 20
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->markdownText:Ljava/lang/String;

    .line 21
    .line 22
    iput-boolean p4, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->isHeader:Z

    .line 23
    .line 24
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->alignment:Landroid/text/Layout$Alignment;

    .line 25
    .line 26
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;Landroid/text/Spannable;Ljava/lang/String;Ljava/lang/String;ZLandroid/text/Layout$Alignment;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;
    .locals 0

    .line 1
    and-int/lit8 p7, p6, 0x1

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->attributedText:Landroid/text/Spannable;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p7, p6, 0x2

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->plainText:Ljava/lang/String;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p7, p6, 0x4

    .line 14
    .line 15
    if-eqz p7, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->markdownText:Ljava/lang/String;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p7, p6, 0x8

    .line 20
    .line 21
    if-eqz p7, :cond_3

    .line 22
    .line 23
    iget-boolean p4, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->isHeader:Z

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p6, p6, 0x10

    .line 26
    .line 27
    if-eqz p6, :cond_4

    .line 28
    .line 29
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->alignment:Landroid/text/Layout$Alignment;

    .line 30
    .line 31
    :cond_4
    move p6, p4

    .line 32
    move-object p7, p5

    .line 33
    move-object p4, p2

    .line 34
    move-object p5, p3

    .line 35
    move-object p2, p0

    .line 36
    move-object p3, p1

    .line 37
    invoke-virtual/range {p2 .. p7}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->copy(Landroid/text/Spannable;Ljava/lang/String;Ljava/lang/String;ZLandroid/text/Layout$Alignment;)Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method


# virtual methods
.method public final component1()Landroid/text/Spannable;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->attributedText:Landroid/text/Spannable;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->plainText:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->markdownText:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->isHeader:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component5()Landroid/text/Layout$Alignment;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->alignment:Landroid/text/Layout$Alignment;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Landroid/text/Spannable;Ljava/lang/String;Ljava/lang/String;ZLandroid/text/Layout$Alignment;)Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    new-instance p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;

    .line 14
    .line 15
    invoke-direct/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;-><init>(Landroid/text/Spannable;Ljava/lang/String;Ljava/lang/String;ZLandroid/text/Layout$Alignment;)V

    .line 16
    .line 17
    .line 18
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->attributedText:Landroid/text/Spannable;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->attributedText:Landroid/text/Spannable;

    .line 16
    .line 17
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->plainText:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->plainText:Ljava/lang/String;

    .line 27
    .line 28
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->markdownText:Ljava/lang/String;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->markdownText:Ljava/lang/String;

    .line 38
    .line 39
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-nez v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->isHeader:Z

    .line 47
    .line 48
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->isHeader:Z

    .line 49
    .line 50
    if-eq v1, v3, :cond_5

    .line 51
    .line 52
    return v2

    .line 53
    :cond_5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->alignment:Landroid/text/Layout$Alignment;

    .line 54
    .line 55
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->alignment:Landroid/text/Layout$Alignment;

    .line 56
    .line 57
    if-eq p0, p1, :cond_6

    .line 58
    .line 59
    return v2

    .line 60
    :cond_6
    return v0
.end method

.method public final getAlignment()Landroid/text/Layout$Alignment;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->alignment:Landroid/text/Layout$Alignment;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getAttributedText()Landroid/text/Spannable;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->attributedText:Landroid/text/Spannable;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMarkdownText()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->markdownText:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPlainText()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->plainText:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->attributedText:Landroid/text/Spannable;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x1f

    .line 8
    .line 9
    mul-int/2addr v0, v1

    .line 10
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->plainText:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->markdownText:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->isHeader:Z

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->alignment:Landroid/text/Layout$Alignment;

    .line 29
    .line 30
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    add-int/2addr p0, v0

    .line 35
    return p0
.end method

.method public final isHeader()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->isHeader:Z

    .line 2
    .line 3
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->attributedText:Landroid/text/Spannable;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->plainText:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->markdownText:Ljava/lang/String;

    .line 6
    .line 7
    iget-boolean v3, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->isHeader:Z

    .line 8
    .line 9
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->alignment:Landroid/text/Layout$Alignment;

    .line 10
    .line 11
    new-instance v4, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v5, "TableCellData(attributedText="

    .line 14
    .line 15
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v0, ", plainText="

    .line 22
    .line 23
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v0, ", markdownText="

    .line 30
    .line 31
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string v0, ", isHeader="

    .line 38
    .line 39
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string v0, ", alignment="

    .line 46
    .line 47
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string p0, ")"

    .line 54
    .line 55
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method
