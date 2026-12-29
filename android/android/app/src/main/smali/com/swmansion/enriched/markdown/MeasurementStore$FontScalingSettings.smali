.class final Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/MeasurementStore;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "FontScalingSettings"
.end annotation


# instance fields
.field private final allowFontScaling:Z

.field private final maxFontSizeMultiplier:F


# direct methods
.method public constructor <init>()V
    .locals 4

    .line 18
    const/4 v0, 0x3

    const/4 v1, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    invoke-direct {p0, v2, v3, v0, v1}, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;-><init>(ZFILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(ZF)V
    .locals 0

    .line 15
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 16
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->allowFontScaling:Z

    .line 17
    iput p2, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->maxFontSizeMultiplier:F

    return-void
.end method

.method public synthetic constructor <init>(ZFILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x1

    .line 6
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 7
    .line 8
    if-eqz p3, :cond_1

    .line 9
    .line 10
    const/4 p2, 0x0

    .line 11
    :cond_1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;-><init>(ZF)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;ZFILjava/lang/Object;)Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;
    .locals 0

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->allowFontScaling:Z

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 8
    .line 9
    if-eqz p3, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->maxFontSizeMultiplier:F

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->copy(ZF)Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method


# virtual methods
.method public final component1()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->allowFontScaling:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component2()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->maxFontSizeMultiplier:F

    .line 2
    .line 3
    return p0
.end method

.method public final copy(ZF)Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;-><init>(ZF)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;

    .line 12
    .line 13
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->allowFontScaling:Z

    .line 14
    .line 15
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->allowFontScaling:Z

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->maxFontSizeMultiplier:F

    .line 21
    .line 22
    iget p1, p1, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->maxFontSizeMultiplier:F

    .line 23
    .line 24
    invoke-static {p0, p1}, Ljava/lang/Float;->compare(FF)I

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    if-eqz p0, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    return v0
.end method

.method public final getAllowFontScaling()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->allowFontScaling:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getMaxFontSizeMultiplier()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->maxFontSizeMultiplier:F

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->allowFontScaling:Z

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Boolean;->hashCode(Z)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    mul-int/lit8 v0, v0, 0x1f

    .line 8
    .line 9
    iget p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->maxFontSizeMultiplier:F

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
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->allowFontScaling:Z

    .line 2
    .line 3
    iget p0, p0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->maxFontSizeMultiplier:F

    .line 4
    .line 5
    new-instance v1, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v2, "FontScalingSettings(allowFontScaling="

    .line 8
    .line 9
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    const-string v0, ", maxFontSizeMultiplier="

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
