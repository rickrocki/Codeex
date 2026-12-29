.class public final Lcom/swmansion/reanimated/css/CSSPropertyWriterKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final cssPropertyWriterFor(IDD)Lcom/swmansion/reanimated/css/CSSPropertyWriter;
    .locals 2

    .line 1
    if-eqz p0, :cond_5

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    if-eq p0, v0, :cond_4

    .line 5
    .line 6
    const/4 v0, 0x2

    .line 7
    if-eq p0, v0, :cond_3

    .line 8
    .line 9
    const/4 v0, 0x3

    .line 10
    if-eq p0, v0, :cond_2

    .line 11
    .line 12
    const/4 v0, 0x4

    .line 13
    const/4 v1, 0x0

    .line 14
    if-eq p0, v0, :cond_0

    .line 15
    .line 16
    return-object v1

    .line 17
    :cond_0
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 18
    .line 19
    const/16 v0, 0x1c

    .line 20
    .line 21
    if-lt p0, v0, :cond_1

    .line 22
    .line 23
    new-instance p0, Lcom/swmansion/reanimated/css/ColorBlendWriter;

    .line 24
    .line 25
    invoke-static {p1, p2}, Lcom/swmansion/reanimated/css/CSSPropertyWriterKt;->toColorInt(D)I

    .line 26
    .line 27
    .line 28
    move-result p1

    .line 29
    invoke-static {p3, p4}, Lcom/swmansion/reanimated/css/CSSPropertyWriterKt;->toColorInt(D)I

    .line 30
    .line 31
    .line 32
    move-result p2

    .line 33
    sget-object p3, Lcom/swmansion/reanimated/css/ShadowColorAccess;->INSTANCE:Lcom/swmansion/reanimated/css/ShadowColorAccess;

    .line 34
    .line 35
    const-string p4, "shadowColor"

    .line 36
    .line 37
    invoke-direct {p0, p4, p1, p2, p3}, Lcom/swmansion/reanimated/css/ColorBlendWriter;-><init>(Ljava/lang/String;IILcom/swmansion/reanimated/css/ColorAccess;)V

    .line 38
    .line 39
    .line 40
    return-object p0

    .line 41
    :cond_1
    return-object v1

    .line 42
    :cond_2
    sget-object p0, Lcom/swmansion/reanimated/css/BorderRadiusWriter;->INSTANCE:Lcom/swmansion/reanimated/css/BorderRadiusWriter;

    .line 43
    .line 44
    return-object p0

    .line 45
    :cond_3
    new-instance p0, Lcom/swmansion/reanimated/css/ColorBlendWriter;

    .line 46
    .line 47
    invoke-static {p1, p2}, Lcom/swmansion/reanimated/css/CSSPropertyWriterKt;->toColorInt(D)I

    .line 48
    .line 49
    .line 50
    move-result p1

    .line 51
    invoke-static {p3, p4}, Lcom/swmansion/reanimated/css/CSSPropertyWriterKt;->toColorInt(D)I

    .line 52
    .line 53
    .line 54
    move-result p2

    .line 55
    sget-object p3, Lcom/swmansion/reanimated/css/BorderColorAccess;->INSTANCE:Lcom/swmansion/reanimated/css/BorderColorAccess;

    .line 56
    .line 57
    const-string p4, "borderColor"

    .line 58
    .line 59
    invoke-direct {p0, p4, p1, p2, p3}, Lcom/swmansion/reanimated/css/ColorBlendWriter;-><init>(Ljava/lang/String;IILcom/swmansion/reanimated/css/ColorAccess;)V

    .line 60
    .line 61
    .line 62
    return-object p0

    .line 63
    :cond_4
    new-instance p0, Lcom/swmansion/reanimated/css/ColorBlendWriter;

    .line 64
    .line 65
    invoke-static {p1, p2}, Lcom/swmansion/reanimated/css/CSSPropertyWriterKt;->toColorInt(D)I

    .line 66
    .line 67
    .line 68
    move-result p1

    .line 69
    invoke-static {p3, p4}, Lcom/swmansion/reanimated/css/CSSPropertyWriterKt;->toColorInt(D)I

    .line 70
    .line 71
    .line 72
    move-result p2

    .line 73
    sget-object p3, Lcom/swmansion/reanimated/css/BackgroundColorAccess;->INSTANCE:Lcom/swmansion/reanimated/css/BackgroundColorAccess;

    .line 74
    .line 75
    const-string p4, "backgroundColor"

    .line 76
    .line 77
    invoke-direct {p0, p4, p1, p2, p3}, Lcom/swmansion/reanimated/css/ColorBlendWriter;-><init>(Ljava/lang/String;IILcom/swmansion/reanimated/css/ColorAccess;)V

    .line 78
    .line 79
    .line 80
    return-object p0

    .line 81
    :cond_5
    sget-object p0, Lcom/swmansion/reanimated/css/AlphaProperty;->INSTANCE:Lcom/swmansion/reanimated/css/AlphaProperty;

    .line 82
    .line 83
    return-object p0
.end method

.method private static final toColorInt(D)I
    .locals 0

    .line 1
    double-to-long p0, p0

    .line 2
    long-to-int p0, p0

    .line 3
    return p0
.end method
