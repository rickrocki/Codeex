.class public final Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;

.field private static final handlerFactories:[Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "[",
            "Lcom/swmansion/gesturehandler/core/GestureHandler$Factory<",
            "*>;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 11

    .line 1
    new-instance v0, Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;->INSTANCE:Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;

    .line 7
    .line 8
    new-instance v0, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Factory;

    .line 9
    .line 10
    invoke-direct {v0}, Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler$Factory;-><init>()V

    .line 11
    .line 12
    .line 13
    new-instance v1, Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory;

    .line 14
    .line 15
    invoke-direct {v1}, Lcom/swmansion/gesturehandler/core/TapGestureHandler$Factory;-><init>()V

    .line 16
    .line 17
    .line 18
    new-instance v2, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory;

    .line 19
    .line 20
    invoke-direct {v2}, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory;-><init>()V

    .line 21
    .line 22
    .line 23
    new-instance v3, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory;

    .line 24
    .line 25
    invoke-direct {v3}, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory;-><init>()V

    .line 26
    .line 27
    .line 28
    new-instance v4, Lcom/swmansion/gesturehandler/core/PinchGestureHandler$Factory;

    .line 29
    .line 30
    invoke-direct {v4}, Lcom/swmansion/gesturehandler/core/PinchGestureHandler$Factory;-><init>()V

    .line 31
    .line 32
    .line 33
    new-instance v5, Lcom/swmansion/gesturehandler/core/RotationGestureHandler$Factory;

    .line 34
    .line 35
    invoke-direct {v5}, Lcom/swmansion/gesturehandler/core/RotationGestureHandler$Factory;-><init>()V

    .line 36
    .line 37
    .line 38
    new-instance v6, Lcom/swmansion/gesturehandler/core/FlingGestureHandler$Factory;

    .line 39
    .line 40
    invoke-direct {v6}, Lcom/swmansion/gesturehandler/core/FlingGestureHandler$Factory;-><init>()V

    .line 41
    .line 42
    .line 43
    new-instance v7, Lcom/swmansion/gesturehandler/core/ManualGestureHandler$Factory;

    .line 44
    .line 45
    invoke-direct {v7}, Lcom/swmansion/gesturehandler/core/ManualGestureHandler$Factory;-><init>()V

    .line 46
    .line 47
    .line 48
    new-instance v8, Lcom/swmansion/gesturehandler/core/HoverGestureHandler$Factory;

    .line 49
    .line 50
    invoke-direct {v8}, Lcom/swmansion/gesturehandler/core/HoverGestureHandler$Factory;-><init>()V

    .line 51
    .line 52
    .line 53
    const/16 v9, 0x9

    .line 54
    .line 55
    new-array v9, v9, [Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;

    .line 56
    .line 57
    const/4 v10, 0x0

    .line 58
    aput-object v0, v9, v10

    .line 59
    .line 60
    const/4 v0, 0x1

    .line 61
    aput-object v1, v9, v0

    .line 62
    .line 63
    const/4 v0, 0x2

    .line 64
    aput-object v2, v9, v0

    .line 65
    .line 66
    const/4 v0, 0x3

    .line 67
    aput-object v3, v9, v0

    .line 68
    .line 69
    const/4 v0, 0x4

    .line 70
    aput-object v4, v9, v0

    .line 71
    .line 72
    const/4 v0, 0x5

    .line 73
    aput-object v5, v9, v0

    .line 74
    .line 75
    const/4 v0, 0x6

    .line 76
    aput-object v6, v9, v0

    .line 77
    .line 78
    const/4 v0, 0x7

    .line 79
    aput-object v7, v9, v0

    .line 80
    .line 81
    const/16 v0, 0x8

    .line 82
    .line 83
    aput-object v8, v9, v0

    .line 84
    .line 85
    sput-object v9, Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;->handlerFactories:[Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;

    .line 86
    .line 87
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final findFactoryForHandler(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">(",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ")",
            "Lcom/swmansion/gesturehandler/core/GestureHandler$Factory<",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;->handlerFactories:[Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;

    .line 5
    .line 6
    array-length v0, p0

    .line 7
    const/4 v1, 0x0

    .line 8
    :goto_0
    if-ge v1, v0, :cond_1

    .line 9
    .line 10
    aget-object v2, p0, v1

    .line 11
    .line 12
    invoke-virtual {v2}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;->getType()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    move-result-object v4

    .line 20
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    move-result v3

    .line 24
    if-eqz v3, :cond_0

    .line 25
    .line 26
    return-object v2

    .line 27
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_1
    const/4 p0, 0x0

    .line 31
    return-object p0
.end method

.method public final findFactoryForName(Ljava/lang/String;)Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">(",
            "Ljava/lang/String;",
            ")",
            "Lcom/swmansion/gesturehandler/core/GestureHandler$Factory<",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;->handlerFactories:[Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;

    .line 5
    .line 6
    array-length v0, p0

    .line 7
    const/4 v1, 0x0

    .line 8
    :goto_0
    if-ge v1, v0, :cond_1

    .line 9
    .line 10
    aget-object v2, p0, v1

    .line 11
    .line 12
    invoke-virtual {v2}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;->getName()Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    invoke-static {v3, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result v3

    .line 20
    if-eqz v3, :cond_0

    .line 21
    .line 22
    return-object v2

    .line 23
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_1
    const/4 p0, 0x0

    .line 27
    return-object p0
.end method
