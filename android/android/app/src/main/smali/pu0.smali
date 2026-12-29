.class public final synthetic Lpu0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/Comparator;


# instance fields
.field public final synthetic W:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 8
    iput-byte p1, p0, Lpu0;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lub1;)V
    .locals 0

    .line 1
    const/4 p1, 0x4

    .line 2
    iput-byte p1, p0, Lpu0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final compare(Ljava/lang/Object;Ljava/lang/Object;)I
    .locals 5

    .line 1
    iget-byte p0, p0, Lpu0;->W:B

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    packed-switch p0, :pswitch_data_0

    .line 5
    .line 6
    .line 7
    check-cast p1, Lcom/facebook/react/uimanager/ViewAtIndex;

    .line 8
    .line 9
    check-cast p2, Lcom/facebook/react/uimanager/ViewAtIndex;

    .line 10
    .line 11
    invoke-static {p1, p2}, Lcom/facebook/react/uimanager/ViewAtIndex;->a(Lcom/facebook/react/uimanager/ViewAtIndex;Lcom/facebook/react/uimanager/ViewAtIndex;)I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    return p0

    .line 16
    :pswitch_0
    check-cast p1, Lnf;

    .line 17
    .line 18
    check-cast p2, Lnf;

    .line 19
    .line 20
    iget-object p0, p1, Lnf;->a:Lzc0;

    .line 21
    .line 22
    iget-object p0, p0, Lzc0;->j:Ljava/lang/Class;

    .line 23
    .line 24
    const/4 p1, 0x1

    .line 25
    const-class v1, Lgq2;

    .line 26
    .line 27
    const-class v2, Ls42;

    .line 28
    .line 29
    const/4 v3, 0x2

    .line 30
    const-class v4, Landroid/media/MediaCodec;

    .line 31
    .line 32
    if-ne p0, v4, :cond_0

    .line 33
    .line 34
    move p0, v3

    .line 35
    goto :goto_0

    .line 36
    :cond_0
    if-eq p0, v2, :cond_1

    .line 37
    .line 38
    if-eq p0, v1, :cond_1

    .line 39
    .line 40
    move p0, p1

    .line 41
    goto :goto_0

    .line 42
    :cond_1
    move p0, v0

    .line 43
    :goto_0
    iget-object p2, p2, Lnf;->a:Lzc0;

    .line 44
    .line 45
    iget-object p2, p2, Lzc0;->j:Ljava/lang/Class;

    .line 46
    .line 47
    if-ne p2, v4, :cond_2

    .line 48
    .line 49
    move v0, v3

    .line 50
    goto :goto_1

    .line 51
    :cond_2
    if-eq p2, v2, :cond_3

    .line 52
    .line 53
    if-eq p2, v1, :cond_3

    .line 54
    .line 55
    move v0, p1

    .line 56
    :cond_3
    :goto_1
    sub-int/2addr p0, v0

    .line 57
    return p0

    .line 58
    :pswitch_1
    check-cast p1, Lce;

    .line 59
    .line 60
    check-cast p2, Lce;

    .line 61
    .line 62
    iget-object p0, p1, Lce;->a:Ljava/lang/String;

    .line 63
    .line 64
    iget-object p1, p2, Lce;->a:Ljava/lang/String;

    .line 65
    .line 66
    invoke-virtual {p0, p1}, Ljava/lang/String;->compareTo(Ljava/lang/String;)I

    .line 67
    .line 68
    .line 69
    move-result p0

    .line 70
    return p0

    .line 71
    :pswitch_2
    check-cast p1, Lqy2;

    .line 72
    .line 73
    check-cast p2, Lqy2;

    .line 74
    .line 75
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 76
    .line 77
    .line 78
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 79
    .line 80
    .line 81
    return v0

    .line 82
    :pswitch_3
    check-cast p1, Lcom/swmansion/gesturehandler/core/GestureHandler;

    .line 83
    .line 84
    check-cast p2, Lcom/swmansion/gesturehandler/core/GestureHandler;

    .line 85
    .line 86
    invoke-static {p1, p2}, Lcom/swmansion/gesturehandler/core/GestureHandlerOrchestrator;->b(Lcom/swmansion/gesturehandler/core/GestureHandler;Lcom/swmansion/gesturehandler/core/GestureHandler;)I

    .line 87
    .line 88
    .line 89
    move-result p0

    .line 90
    return p0

    .line 91
    :pswitch_4
    check-cast p1, [B

    .line 92
    .line 93
    check-cast p2, [B

    .line 94
    .line 95
    array-length p0, p1

    .line 96
    array-length v1, p2

    .line 97
    if-eq p0, v1, :cond_4

    .line 98
    .line 99
    array-length p0, p1

    .line 100
    array-length p1, p2

    .line 101
    sub-int v0, p0, p1

    .line 102
    .line 103
    goto :goto_3

    .line 104
    :cond_4
    move p0, v0

    .line 105
    :goto_2
    array-length v1, p1

    .line 106
    if-ge p0, v1, :cond_6

    .line 107
    .line 108
    aget-byte v1, p1, p0

    .line 109
    .line 110
    aget-byte v2, p2, p0

    .line 111
    .line 112
    if-eq v1, v2, :cond_5

    .line 113
    .line 114
    sub-int v0, v1, v2

    .line 115
    .line 116
    goto :goto_3

    .line 117
    :cond_5
    add-int/lit8 p0, p0, 0x1

    .line 118
    .line 119
    goto :goto_2

    .line 120
    :cond_6
    :goto_3
    return v0

    .line 121
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
