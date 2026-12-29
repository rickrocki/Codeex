.class public final Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge$Companion;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge$Companion;

.field public static final LISTENER_CLASS:Ljava/lang/String; = "com.facebook.react.interfaces.ExtraWindowEventListener"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final TAG:Ljava/lang/String; = "Reanimated"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field


# instance fields
.field private final hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

.field private listener:Ljava/lang/Object;

.field private final reactContext:Lcom/facebook/react/bridge/ReactContext;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->Companion:Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactContext;Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->reactContext:Lcom/facebook/react/bridge/ReactContext;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 13
    .line 14
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;Ljava/lang/Object;Ljava/lang/reflect/Method;[Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->install$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;Ljava/lang/Object;Ljava/lang/reflect/Method;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final install$lambda$0(Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;Ljava/lang/Object;Ljava/lang/reflect/Method;[Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/reflect/Method;->getName()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p2

    .line 5
    if-eqz p2, :cond_1

    .line 6
    .line 7
    invoke-virtual {p2}, Ljava/lang/String;->hashCode()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const/4 v1, 0x0

    .line 12
    sparse-switch v0, :sswitch_data_0

    .line 13
    .line 14
    .line 15
    goto :goto_0

    .line 16
    :sswitch_0
    const-string p1, "onExtraWindowCreate"

    .line 17
    .line 18
    invoke-virtual {p2, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    if-eqz p1, :cond_1

    .line 23
    .line 24
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 25
    .line 26
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    aget-object p1, p3, v1

    .line 30
    .line 31
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    check-cast p1, Landroid/view/Window;

    .line 35
    .line 36
    invoke-virtual {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->observeExtraWindow(Landroid/view/Window;)V

    .line 37
    .line 38
    .line 39
    goto :goto_0

    .line 40
    :sswitch_1
    const-string p1, "onExtraWindowDestroy"

    .line 41
    .line 42
    invoke-virtual {p2, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result p1

    .line 46
    if-eqz p1, :cond_1

    .line 47
    .line 48
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->hover:Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;

    .line 49
    .line 50
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    aget-object p1, p3, v1

    .line 54
    .line 55
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    check-cast p1, Landroid/view/Window;

    .line 59
    .line 60
    invoke-virtual {p0, p1}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->stopObservingExtraWindow(Landroid/view/Window;)V

    .line 61
    .line 62
    .line 63
    goto :goto_0

    .line 64
    :sswitch_2
    const-string p0, "hashCode"

    .line 65
    .line 66
    invoke-virtual {p2, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    move-result p0

    .line 70
    if-eqz p0, :cond_1

    .line 71
    .line 72
    invoke-static {p1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 73
    .line 74
    .line 75
    move-result p0

    .line 76
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    return-object p0

    .line 81
    :sswitch_3
    const-string p0, "equals"

    .line 82
    .line 83
    invoke-virtual {p2, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    move-result p0

    .line 87
    if-eqz p0, :cond_1

    .line 88
    .line 89
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 90
    .line 91
    .line 92
    aget-object p0, p3, v1

    .line 93
    .line 94
    if-ne p1, p0, :cond_0

    .line 95
    .line 96
    const/4 v1, 0x1

    .line 97
    :cond_0
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 98
    .line 99
    .line 100
    move-result-object p0

    .line 101
    return-object p0

    .line 102
    :sswitch_4
    const-string p0, "toString"

    .line 103
    .line 104
    invoke-virtual {p2, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    move-result p0

    .line 108
    if-eqz p0, :cond_1

    .line 109
    .line 110
    invoke-static {p1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 111
    .line 112
    .line 113
    move-result p0

    .line 114
    invoke-static {p0}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 115
    .line 116
    .line 117
    move-result-object p0

    .line 118
    const-string p1, "ReanimatedExtraWindowListener@"

    .line 119
    .line 120
    invoke-static {p1, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object p0

    .line 124
    return-object p0

    .line 125
    :cond_1
    :goto_0
    const/4 p0, 0x0

    .line 126
    return-object p0

    .line 127
    :sswitch_data_0
    .sparse-switch
        -0x69e9ad94 -> :sswitch_4
        -0x4d378041 -> :sswitch_3
        0x8cdac1b -> :sswitch_2
        0x58e873f9 -> :sswitch_1
        0x7576d11d -> :sswitch_0
    .end sparse-switch
.end method


# virtual methods
.method public final install()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->listener:Ljava/lang/Object;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    :try_start_0
    const-class v0, Lcom/facebook/react/interfaces/ExtraWindowEventListener;

    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/lang/Class;->getClassLoader()Ljava/lang/ClassLoader;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    filled-new-array {v0}, [Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    move-result-object v2

    .line 16
    new-instance v3, Ldq0;

    .line 17
    .line 18
    invoke-direct {v3, p0}, Ldq0;-><init>(Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;)V

    .line 19
    .line 20
    .line 21
    invoke-static {v1, v2, v3}, Ljava/lang/reflect/Proxy;->newProxyInstance(Ljava/lang/ClassLoader;[Ljava/lang/Class;Ljava/lang/reflect/InvocationHandler;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    iget-object v2, p0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->reactContext:Lcom/facebook/react/bridge/ReactContext;

    .line 26
    .line 27
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    const-string v3, "addExtraWindowEventListener"

    .line 32
    .line 33
    filled-new-array {v0}, [Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-virtual {v2, v3, v0}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    iget-object v2, p0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->reactContext:Lcom/facebook/react/bridge/ReactContext;

    .line 42
    .line 43
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v3

    .line 47
    invoke-virtual {v0, v2, v3}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    iput-object v1, p0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->listener:Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 51
    .line 52
    return-void

    .line 53
    :catchall_0
    move-exception p0

    .line 54
    const-string v0, "Reanimated"

    .line 55
    .line 56
    const-string v1, "ExtraWindowEventListener unavailable; modal :hover uses the per-view fallback"

    .line 57
    .line 58
    invoke-static {v0, v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 59
    .line 60
    .line 61
    return-void
.end method

.method public final uninstall()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->listener:Ljava/lang/Object;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v1, 0x0

    .line 7
    iput-object v1, p0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->listener:Ljava/lang/Object;

    .line 8
    .line 9
    :try_start_0
    const-class v1, Lcom/facebook/react/interfaces/ExtraWindowEventListener;

    .line 10
    .line 11
    iget-object v2, p0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->reactContext:Lcom/facebook/react/bridge/ReactContext;

    .line 12
    .line 13
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    const-string v3, "removeExtraWindowEventListener"

    .line 18
    .line 19
    filled-new-array {v1}, [Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    invoke-virtual {v2, v3, v1}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    iget-object p0, p0, Lcom/swmansion/reanimated/pseudoSelectors/ExtraWindowObserverBridge;->reactContext:Lcom/facebook/react/bridge/ReactContext;

    .line 28
    .line 29
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    invoke-virtual {v1, p0, v0}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :catchall_0
    move-exception p0

    .line 38
    const-string v0, "Reanimated"

    .line 39
    .line 40
    const-string v1, "Failed to remove ExtraWindowEventListener"

    .line 41
    .line 42
    invoke-static {v0, v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 43
    .line 44
    .line 45
    return-void
.end method
