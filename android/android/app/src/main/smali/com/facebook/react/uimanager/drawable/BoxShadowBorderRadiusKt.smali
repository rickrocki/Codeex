.class public final Lcom/facebook/react/uimanager/drawable/BoxShadowBorderRadiusKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final adjustRadiusForSpread(FF)F
    .locals 6

    .line 1
    invoke-static {p1}, Ljava/lang/Math;->abs(F)F

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    cmpg-float v0, p0, v0

    .line 6
    .line 7
    const/high16 v1, 0x3f800000    # 1.0f

    .line 8
    .line 9
    if-gez v0, :cond_0

    .line 10
    .line 11
    invoke-static {p1}, Ljava/lang/Math;->abs(F)F

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    div-float v0, p0, v0

    .line 16
    .line 17
    sub-float/2addr v0, v1

    .line 18
    float-to-double v2, v0

    .line 19
    const-wide/high16 v4, 0x4008000000000000L    # 3.0

    .line 20
    .line 21
    invoke-static {v2, v3, v4, v5}, Ljava/lang/Math;->pow(DD)D

    .line 22
    .line 23
    .line 24
    move-result-wide v2

    .line 25
    double-to-float v0, v2

    .line 26
    add-float/2addr v1, v0

    .line 27
    :cond_0
    mul-float/2addr p1, v1

    .line 28
    add-float/2addr p1, p0

    .line 29
    const/4 p0, 0x0

    .line 30
    cmpg-float v0, p1, p0

    .line 31
    .line 32
    if-gez v0, :cond_1

    .line 33
    .line 34
    return p0

    .line 35
    :cond_1
    return p1
.end method
