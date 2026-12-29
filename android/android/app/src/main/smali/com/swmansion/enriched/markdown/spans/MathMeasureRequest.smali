.class public final Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final fontSize:F

.field private final latex:Ljava/lang/String;

.field private final mode:Lcom/swmansion/enriched/markdown/spans/MathRenderMode;


# direct methods
.method public constructor <init>(FLjava/lang/String;Lcom/swmansion/enriched/markdown/spans/MathRenderMode;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->fontSize:F

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->latex:Ljava/lang/String;

    .line 13
    .line 14
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->mode:Lcom/swmansion/enriched/markdown/spans/MathRenderMode;

    .line 15
    .line 16
    return-void
.end method

.method public synthetic constructor <init>(FLjava/lang/String;Lcom/swmansion/enriched/markdown/spans/MathRenderMode;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p4, p4, 0x4

    if-eqz p4, :cond_0

    .line 17
    sget-object p3, Lcom/swmansion/enriched/markdown/spans/MathRenderMode;->Text:Lcom/swmansion/enriched/markdown/spans/MathRenderMode;

    .line 18
    :cond_0
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;-><init>(FLjava/lang/String;Lcom/swmansion/enriched/markdown/spans/MathRenderMode;)V

    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;FLjava/lang/String;Lcom/swmansion/enriched/markdown/spans/MathRenderMode;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x1

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->fontSize:F

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p5, p4, 0x2

    .line 8
    .line 9
    if-eqz p5, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->latex:Ljava/lang/String;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p4, p4, 0x4

    .line 14
    .line 15
    if-eqz p4, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->mode:Lcom/swmansion/enriched/markdown/spans/MathRenderMode;

    .line 18
    .line 19
    :cond_2
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->copy(FLjava/lang/String;Lcom/swmansion/enriched/markdown/spans/MathRenderMode;)Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method


# virtual methods
.method public final component1()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->latex:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Lcom/swmansion/enriched/markdown/spans/MathRenderMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->mode:Lcom/swmansion/enriched/markdown/spans/MathRenderMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(FLjava/lang/String;Lcom/swmansion/enriched/markdown/spans/MathRenderMode;)Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;

    .line 8
    .line 9
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;-><init>(FLjava/lang/String;Lcom/swmansion/enriched/markdown/spans/MathRenderMode;)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->fontSize:F

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->fontSize:F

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->latex:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->latex:Ljava/lang/String;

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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->mode:Lcom/swmansion/enriched/markdown/spans/MathRenderMode;

    .line 36
    .line 37
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->mode:Lcom/swmansion/enriched/markdown/spans/MathRenderMode;

    .line 38
    .line 39
    if-eq p0, p1, :cond_4

    .line 40
    .line 41
    return v2

    .line 42
    :cond_4
    return v0
.end method

.method public final getFontSize()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final getLatex()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->latex:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMode()Lcom/swmansion/enriched/markdown/spans/MathRenderMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->mode:Lcom/swmansion/enriched/markdown/spans/MathRenderMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->fontSize:F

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
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->latex:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->mode:Lcom/swmansion/enriched/markdown/spans/MathRenderMode;

    .line 17
    .line 18
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    add-int/2addr p0, v0

    .line 23
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 4

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->fontSize:F

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->latex:Ljava/lang/String;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->mode:Lcom/swmansion/enriched/markdown/spans/MathRenderMode;

    .line 6
    .line 7
    new-instance v2, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v3, "MathMeasureRequest(fontSize="

    .line 10
    .line 11
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v0, ", latex="

    .line 18
    .line 19
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", mode="

    .line 26
    .line 27
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string p0, ")"

    .line 34
    .line 35
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0
.end method
