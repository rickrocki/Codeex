.class final Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/MeasurementStore;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "MeasurementParams"
.end annotation


# instance fields
.field private final cachedSize:J

.field private final cachedWidth:F

.field private final markdownHash:I

.field private final paintParams:Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;

.field private final spannable:Ljava/lang/CharSequence;


# direct methods
.method public constructor <init>(FJLjava/lang/CharSequence;Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;I)V
    .locals 0

    .line 1
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p1, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedWidth:F

    .line 8
    .line 9
    iput-wide p2, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedSize:J

    .line 10
    .line 11
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->spannable:Ljava/lang/CharSequence;

    .line 12
    .line 13
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->paintParams:Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;

    .line 14
    .line 15
    iput p6, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->markdownHash:I

    .line 16
    .line 17
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;FJLjava/lang/CharSequence;Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;IILjava/lang/Object;)Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;
    .locals 0

    .line 1
    and-int/lit8 p8, p7, 0x1

    .line 2
    .line 3
    if-eqz p8, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedWidth:F

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p8, p7, 0x2

    .line 8
    .line 9
    if-eqz p8, :cond_1

    .line 10
    .line 11
    iget-wide p2, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedSize:J

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p8, p7, 0x4

    .line 14
    .line 15
    if-eqz p8, :cond_2

    .line 16
    .line 17
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->spannable:Ljava/lang/CharSequence;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p8, p7, 0x8

    .line 20
    .line 21
    if-eqz p8, :cond_3

    .line 22
    .line 23
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->paintParams:Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p7, p7, 0x10

    .line 26
    .line 27
    if-eqz p7, :cond_4

    .line 28
    .line 29
    iget p6, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->markdownHash:I

    .line 30
    .line 31
    :cond_4
    move-object p7, p5

    .line 32
    move p8, p6

    .line 33
    move-object p6, p4

    .line 34
    move-wide p4, p2

    .line 35
    move-object p2, p0

    .line 36
    move p3, p1

    .line 37
    invoke-virtual/range {p2 .. p8}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->copy(FJLjava/lang/CharSequence;Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;I)Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method


# virtual methods
.method public final component1()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final component2()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedSize:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()Ljava/lang/CharSequence;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->spannable:Ljava/lang/CharSequence;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->paintParams:Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->markdownHash:I

    .line 2
    .line 3
    return p0
.end method

.method public final copy(FJLjava/lang/CharSequence;Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;I)Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;
    .locals 0

    .line 1
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;

    .line 5
    .line 6
    invoke-direct/range {p0 .. p6}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;-><init>(FJLjava/lang/CharSequence;Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;I)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 7

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedWidth:F

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedWidth:F

    .line 16
    .line 17
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-wide v3, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedSize:J

    .line 25
    .line 26
    iget-wide v5, p1, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedSize:J

    .line 27
    .line 28
    cmp-long v1, v3, v5

    .line 29
    .line 30
    if-eqz v1, :cond_3

    .line 31
    .line 32
    return v2

    .line 33
    :cond_3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->spannable:Ljava/lang/CharSequence;

    .line 34
    .line 35
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->spannable:Ljava/lang/CharSequence;

    .line 36
    .line 37
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-nez v1, :cond_4

    .line 42
    .line 43
    return v2

    .line 44
    :cond_4
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->paintParams:Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;

    .line 45
    .line 46
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->paintParams:Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;

    .line 47
    .line 48
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 49
    .line 50
    .line 51
    move-result v1

    .line 52
    if-nez v1, :cond_5

    .line 53
    .line 54
    return v2

    .line 55
    :cond_5
    iget p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->markdownHash:I

    .line 56
    .line 57
    iget p1, p1, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->markdownHash:I

    .line 58
    .line 59
    if-eq p0, p1, :cond_6

    .line 60
    .line 61
    return v2

    .line 62
    :cond_6
    return v0
.end method

.method public final getCachedSize()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedSize:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getCachedWidth()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final getMarkdownHash()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->markdownHash:I

    .line 2
    .line 3
    return p0
.end method

.method public final getPaintParams()Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->paintParams:Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSpannable()Ljava/lang/CharSequence;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->spannable:Ljava/lang/CharSequence;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedWidth:F

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Float;->hashCode(F)I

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
    iget-wide v2, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedSize:J

    .line 11
    .line 12
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->spannable:Ljava/lang/CharSequence;

    .line 17
    .line 18
    if-nez v2, :cond_0

    .line 19
    .line 20
    const/4 v2, 0x0

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    :goto_0
    add-int/2addr v0, v2

    .line 27
    mul-int/2addr v0, v1

    .line 28
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->paintParams:Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;

    .line 29
    .line 30
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;->hashCode()I

    .line 31
    .line 32
    .line 33
    move-result v2

    .line 34
    add-int/2addr v0, v2

    .line 35
    mul-int/2addr v0, v1

    .line 36
    iget p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->markdownHash:I

    .line 37
    .line 38
    invoke-static {p0}, Ljava/lang/Integer;->hashCode(I)I

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    add-int/2addr p0, v0

    .line 43
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 7

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedWidth:F

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->cachedSize:J

    .line 4
    .line 5
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->spannable:Ljava/lang/CharSequence;

    .line 6
    .line 7
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->paintParams:Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;

    .line 8
    .line 9
    iget p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->markdownHash:I

    .line 10
    .line 11
    new-instance v5, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v6, "MeasurementParams(cachedWidth="

    .line 14
    .line 15
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v0, ", cachedSize="

    .line 22
    .line 23
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v5, v1, v2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v0, ", spannable="

    .line 30
    .line 31
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string v0, ", paintParams="

    .line 38
    .line 39
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string v0, ", markdownHash="

    .line 46
    .line 47
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v5, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string p0, ")"

    .line 54
    .line 55
    invoke-virtual {v5, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method
