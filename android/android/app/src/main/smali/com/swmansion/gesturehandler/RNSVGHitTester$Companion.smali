.class public final Lcom/swmansion/gesturehandler/RNSVGHitTester$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/RNSVGHitTester;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/RNSVGHitTester$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a(Landroid/view/View;)I
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/gesturehandler/RNSVGHitTester$Companion;->hitTest$lambda$0(Landroid/view/View;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final getRootSvgView(Landroid/view/View;)Lcom/horcrux/svg/SvgView;
    .locals 1

    .line 1
    instance-of v0, p1, Lcom/horcrux/svg/VirtualView;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    check-cast p1, Lcom/horcrux/svg/VirtualView;

    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/horcrux/svg/VirtualView;->getSvgView()Lcom/horcrux/svg/SvgView;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_0
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    check-cast p1, Lcom/horcrux/svg/SvgView;

    .line 19
    .line 20
    :goto_0
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    invoke-virtual {p0, v0}, Lcom/swmansion/gesturehandler/RNSVGHitTester$Companion;->isSvgElement(Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    if-eqz v0, :cond_2

    .line 32
    .line 33
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    instance-of v0, v0, Lcom/horcrux/svg/VirtualView;

    .line 38
    .line 39
    if-eqz v0, :cond_1

    .line 40
    .line 41
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 42
    .line 43
    .line 44
    move-result-object p1

    .line 45
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    check-cast p1, Lcom/horcrux/svg/VirtualView;

    .line 49
    .line 50
    invoke-virtual {p1}, Lcom/horcrux/svg/VirtualView;->getSvgView()Lcom/horcrux/svg/SvgView;

    .line 51
    .line 52
    .line 53
    move-result-object p1

    .line 54
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    goto :goto_0

    .line 58
    :cond_1
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    check-cast p1, Lcom/horcrux/svg/SvgView;

    .line 66
    .line 67
    goto :goto_0

    .line 68
    :cond_2
    return-object p1
.end method

.method private static final hitTest$lambda$0(Landroid/view/View;)I
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method


# virtual methods
.method public final hitTest(Landroid/view/View;FF)Z
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/RNSVGHitTester$Companion;->getRootSvgView(Landroid/view/View;)Lcom/horcrux/svg/SvgView;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    const/4 v0, 0x0

    .line 9
    filled-new-array {v0, v0}, [I

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    filled-new-array {v0, v0}, [I

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-virtual {p1, v1}, Landroid/view/View;->getLocationOnScreen([I)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p0, v2}, Landroid/view/View;->getLocationOnScreen([I)V

    .line 21
    .line 22
    .line 23
    aget v3, v1, v0

    .line 24
    .line 25
    int-to-float v3, v3

    .line 26
    add-float/2addr v3, p2

    .line 27
    aget v4, v2, v0

    .line 28
    .line 29
    int-to-float v4, v4

    .line 30
    sub-float/2addr v3, v4

    .line 31
    const/4 v4, 0x1

    .line 32
    aget v1, v1, v4

    .line 33
    .line 34
    int-to-float v1, v1

    .line 35
    add-float/2addr v1, p3

    .line 36
    aget v2, v2, v4

    .line 37
    .line 38
    int-to-float v2, v2

    .line 39
    sub-float/2addr v1, v2

    .line 40
    invoke-virtual {p0, v3, v1}, Lcom/horcrux/svg/SvgView;->reactTagForTouch(FF)I

    .line 41
    .line 42
    .line 43
    move-result p0

    .line 44
    invoke-virtual {p1}, Landroid/view/View;->getId()I

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    if-ne v1, p0, :cond_0

    .line 49
    .line 50
    move v1, v4

    .line 51
    goto :goto_0

    .line 52
    :cond_0
    move v1, v0

    .line 53
    :goto_0
    invoke-virtual {p1}, Landroid/view/View;->getWidth()I

    .line 54
    .line 55
    .line 56
    move-result v2

    .line 57
    int-to-double v2, v2

    .line 58
    float-to-double v5, p2

    .line 59
    const-wide/16 v7, 0x0

    .line 60
    .line 61
    cmpg-double p2, v7, v5

    .line 62
    .line 63
    if-gtz p2, :cond_1

    .line 64
    .line 65
    cmpg-double p2, v5, v2

    .line 66
    .line 67
    if-gtz p2, :cond_1

    .line 68
    .line 69
    invoke-virtual {p1}, Landroid/view/View;->getHeight()I

    .line 70
    .line 71
    .line 72
    move-result p2

    .line 73
    int-to-double v2, p2

    .line 74
    float-to-double p2, p3

    .line 75
    cmpg-double v5, v7, p2

    .line 76
    .line 77
    if-gtz v5, :cond_1

    .line 78
    .line 79
    cmpg-double p2, p2, v2

    .line 80
    .line 81
    if-gtz p2, :cond_1

    .line 82
    .line 83
    move p2, v4

    .line 84
    goto :goto_1

    .line 85
    :cond_1
    move p2, v0

    .line 86
    :goto_1
    instance-of p3, p1, Lcom/horcrux/svg/SvgView;

    .line 87
    .line 88
    if-eqz p3, :cond_4

    .line 89
    .line 90
    check-cast p1, Landroid/view/ViewGroup;

    .line 91
    .line 92
    new-instance p3, Lx20;

    .line 93
    .line 94
    const/4 v2, 0x5

    .line 95
    invoke-direct {p3, p1, v2}, Lx20;-><init>(Ljava/lang/Object;B)V

    .line 96
    .line 97
    .line 98
    new-instance p1, Lcf1;

    .line 99
    .line 100
    const/16 v2, 0x13

    .line 101
    .line 102
    invoke-direct {p1, v2}, Lcf1;-><init>(B)V

    .line 103
    .line 104
    .line 105
    new-instance v2, Lzr0;

    .line 106
    .line 107
    const/4 v3, 0x3

    .line 108
    invoke-direct {v2, p3, p1, v3}, Lzr0;-><init>(Ljava/lang/Object;Lkotlin/jvm/functions/Function1;B)V

    .line 109
    .line 110
    .line 111
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 112
    .line 113
    .line 114
    move-result-object p0

    .line 115
    invoke-static {v2, p0}, Lxj2;->e(Luj2;Ljava/lang/Object;)I

    .line 116
    .line 117
    .line 118
    move-result p0

    .line 119
    if-ltz p0, :cond_2

    .line 120
    .line 121
    move p0, v4

    .line 122
    goto :goto_2

    .line 123
    :cond_2
    move p0, v0

    .line 124
    :goto_2
    if-nez v1, :cond_3

    .line 125
    .line 126
    if-eqz p0, :cond_5

    .line 127
    .line 128
    :cond_3
    if-eqz p2, :cond_5

    .line 129
    .line 130
    goto :goto_3

    .line 131
    :cond_4
    if-eqz v1, :cond_5

    .line 132
    .line 133
    if-eqz p2, :cond_5

    .line 134
    .line 135
    :goto_3
    return v4

    .line 136
    :cond_5
    return v0
.end method

.method public final isSvgElement(Ljava/lang/Object;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    instance-of p0, p1, Lcom/horcrux/svg/VirtualView;

    .line 5
    .line 6
    if-nez p0, :cond_0

    .line 7
    .line 8
    instance-of p0, p1, Lcom/horcrux/svg/SvgView;

    .line 9
    .line 10
    if-nez p0, :cond_0

    .line 11
    .line 12
    const/4 p0, 0x0

    .line 13
    return p0

    .line 14
    :cond_0
    const/4 p0, 0x1

    .line 15
    return p0
.end method
