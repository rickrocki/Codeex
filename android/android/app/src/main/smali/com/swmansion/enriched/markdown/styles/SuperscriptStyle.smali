.class public final Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle$Companion;


# instance fields
.field private final baselineOffsetScale:F

.field private final fontScale:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(FF)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->fontScale:F

    .line 5
    .line 6
    iput p2, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->baselineOffsetScale:F

    .line 7
    .line 8
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;FFILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;
    .locals 0

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->fontScale:F

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 8
    .line 9
    if-eqz p3, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->baselineOffsetScale:F

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->copy(FF)Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method


# virtual methods
.method public final component1()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->fontScale:F

    .line 2
    .line 3
    return p0
.end method

.method public final component2()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->baselineOffsetScale:F

    .line 2
    .line 3
    return p0
.end method

.method public final copy(FF)Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;-><init>(FF)V

    .line 4
    .line 5
    .line 6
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->fontScale:F

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->fontScale:F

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
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->baselineOffsetScale:F

    .line 25
    .line 26
    iget p1, p1, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->baselineOffsetScale:F

    .line 27
    .line 28
    invoke-static {p0, p1}, Ljava/lang/Float;->compare(FF)I

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    if-eqz p0, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    return v0
.end method

.method public final getBaselineOffsetScale()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->baselineOffsetScale:F

    .line 2
    .line 3
    return p0
.end method

.method public final getFontScale()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->fontScale:F

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->fontScale:F

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Float;->hashCode(F)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    mul-int/lit8 v0, v0, 0x1f

    .line 8
    .line 9
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->baselineOffsetScale:F

    .line 10
    .line 11
    invoke-static {p0}, Ljava/lang/Float;->hashCode(F)I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    add-int/2addr p0, v0

    .line 16
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->fontScale:F

    .line 2
    .line 3
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->baselineOffsetScale:F

    .line 4
    .line 5
    new-instance v1, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v2, "SuperscriptStyle(fontScale="

    .line 8
    .line 9
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    const-string v0, ", baselineOffsetScale="

    .line 16
    .line 17
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string p0, ")"

    .line 24
    .line 25
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0
.end method
