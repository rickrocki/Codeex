.class final Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/spans/ImageSpan;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "CacheKey"
.end annotation


# instance fields
.field private final borderRadius:I

.field private final height:I

.field private final resizeMode:Ljava/lang/String;

.field private final url:Ljava/lang/String;

.field private final width:I


# direct methods
.method public constructor <init>(Ljava/lang/String;IIILjava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->url:Ljava/lang/String;

    .line 11
    .line 12
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->width:I

    .line 13
    .line 14
    iput p3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->height:I

    .line 15
    .line 16
    iput p4, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->borderRadius:I

    .line 17
    .line 18
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->resizeMode:Ljava/lang/String;

    .line 19
    .line 20
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;Ljava/lang/String;IIILjava/lang/String;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;
    .locals 0

    .line 1
    and-int/lit8 p7, p6, 0x1

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->url:Ljava/lang/String;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p7, p6, 0x2

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->width:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p7, p6, 0x4

    .line 14
    .line 15
    if-eqz p7, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->height:I

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p7, p6, 0x8

    .line 20
    .line 21
    if-eqz p7, :cond_3

    .line 22
    .line 23
    iget p4, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->borderRadius:I

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p6, p6, 0x10

    .line 26
    .line 27
    if-eqz p6, :cond_4

    .line 28
    .line 29
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->resizeMode:Ljava/lang/String;

    .line 30
    .line 31
    :cond_4
    move p6, p4

    .line 32
    move-object p7, p5

    .line 33
    move p4, p2

    .line 34
    move p5, p3

    .line 35
    move-object p2, p0

    .line 36
    move-object p3, p1

    .line 37
    invoke-virtual/range {p2 .. p7}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->copy(Ljava/lang/String;IIILjava/lang/String;)Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->width:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->height:I

    .line 2
    .line 3
    return p0
.end method

.method public final component4()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->borderRadius:I

    .line 2
    .line 3
    return p0
.end method

.method public final component5()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->resizeMode:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/String;IIILjava/lang/String;)Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;

    .line 8
    .line 9
    invoke-direct/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;-><init>(Ljava/lang/String;IIILjava/lang/String;)V

    .line 10
    .line 11
    .line 12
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->url:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->url:Ljava/lang/String;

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->width:I

    .line 25
    .line 26
    iget v3, p1, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->width:I

    .line 27
    .line 28
    if-eq v1, v3, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->height:I

    .line 32
    .line 33
    iget v3, p1, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->height:I

    .line 34
    .line 35
    if-eq v1, v3, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->borderRadius:I

    .line 39
    .line 40
    iget v3, p1, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->borderRadius:I

    .line 41
    .line 42
    if-eq v1, v3, :cond_5

    .line 43
    .line 44
    return v2

    .line 45
    :cond_5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->resizeMode:Ljava/lang/String;

    .line 46
    .line 47
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->resizeMode:Ljava/lang/String;

    .line 48
    .line 49
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    if-nez p0, :cond_6

    .line 54
    .line 55
    return v2

    .line 56
    :cond_6
    return v0
.end method

.method public final getBorderRadius()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->borderRadius:I

    .line 2
    .line 3
    return p0
.end method

.method public final getHeight()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->height:I

    .line 2
    .line 3
    return p0
.end method

.method public final getResizeMode()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->resizeMode:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getUrl()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWidth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->width:I

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->url:Ljava/lang/String;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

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
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->width:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->height:I

    .line 17
    .line 18
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->borderRadius:I

    .line 23
    .line 24
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->resizeMode:Ljava/lang/String;

    .line 29
    .line 30
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    add-int/2addr p0, v0

    .line 35
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->url:Ljava/lang/String;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->width:I

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->height:I

    .line 6
    .line 7
    iget v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->borderRadius:I

    .line 8
    .line 9
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->resizeMode:Ljava/lang/String;

    .line 10
    .line 11
    const-string v4, ", width="

    .line 12
    .line 13
    const-string v5, ", height="

    .line 14
    .line 15
    const-string v6, "CacheKey(url="

    .line 16
    .line 17
    invoke-static {v6, v0, v4, v5, v1}, Les2;->n(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;I)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    const-string v1, ", borderRadius="

    .line 22
    .line 23
    const-string v4, ", resizeMode="

    .line 24
    .line 25
    invoke-static {v0, v2, v1, v3, v4}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 26
    .line 27
    .line 28
    const-string v1, ")"

    .line 29
    .line 30
    invoke-static {v0, p0, v1}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method
