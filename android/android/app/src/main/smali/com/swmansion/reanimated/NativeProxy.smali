.class public Lcom/swmansion/reanimated/NativeProxy;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/reanimated/NativeProxy$CarrierBatch;,
        Lcom/swmansion/reanimated/NativeProxy$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/reanimated/NativeProxy$Companion;


# instance fields
.field private final animationsDragFactor:I

.field private cppVersion:Ljava/lang/String;

.field private final cssPlatformTransitionsManager:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

.field private firstUptime:J

.field private final gestureHandlerStateManager:Lcom/swmansion/common/GestureHandlerStateManager;

.field private final getViewExistsMethod$delegate:Lkotlin/Lazy;

.field private final keyboardAnimationManager:Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;

.field private final mContext:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ">;"
        }
    .end annotation
.end field

.field private final mFabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

.field private final mHybridData:Lcom/facebook/jni/HybridData;

.field private final mInvalidated:Ljava/util/concurrent/atomic/AtomicBoolean;

.field private final mNativeStateLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

.field private mNodesManager:Lcom/swmansion/reanimated/NodesManager;

.field private final mountListener:Lcom/swmansion/reanimated/NativeProxy$mountListener$1;

.field private final mountingManager$delegate:Lkotlin/Lazy;

.field private final pendingViewTransitionReleases:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/Integer;",
            "Lcom/swmansion/reanimated/NativeProxy$CarrierBatch;",
            ">;"
        }
    .end annotation
.end field

.field private final pseudoSelectorManager:Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;

.field private final reanimatedSensorContainer:Lcom/swmansion/reanimated/sensor/ReanimatedSensorContainer;

.field private slowAnimationsEnabled:Z

.field private final tracksSynchronousWrites:Z

.field private final updatePropsSynchronouslyMethod$delegate:Lkotlin/Lazy;

.field private final usesAnimationBackend:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/reanimated/NativeProxy$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/reanimated/NativeProxy$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/reanimated/NativeProxy;->Companion:Lcom/swmansion/reanimated/NativeProxy$Companion;

    .line 8
    .line 9
    const-string v0, "reanimated"

    .line 10
    .line 11
    invoke-static {v0}, Lcom/facebook/soloader/SoLoader;->l(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/swmansion/reanimated/NodesManager;)V
    .locals 4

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
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 11
    .line 12
    .line 13
    move-result-wide v0

    .line 14
    iput-wide v0, p0, Lcom/swmansion/reanimated/NativeProxy;->firstUptime:J

    .line 15
    .line 16
    const/16 v0, 0xa

    .line 17
    .line 18
    iput v0, p0, Lcom/swmansion/reanimated/NativeProxy;->animationsDragFactor:I

    .line 19
    .line 20
    new-instance v0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 21
    .line 22
    const/4 v1, 0x0

    .line 23
    invoke-direct {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 24
    .line 25
    .line 26
    iput-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->mInvalidated:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 27
    .line 28
    new-instance v0, Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 29
    .line 30
    invoke-direct {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;-><init>()V

    .line 31
    .line 32
    .line 33
    iput-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->mNativeStateLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 34
    .line 35
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 36
    .line 37
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 38
    .line 39
    .line 40
    iput-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->pendingViewTransitionReleases:Ljava/util/concurrent/ConcurrentHashMap;

    .line 41
    .line 42
    new-instance v0, Lcom/swmansion/reanimated/NativeProxy$mountListener$1;

    .line 43
    .line 44
    invoke-direct {v0, p0}, Lcom/swmansion/reanimated/NativeProxy$mountListener$1;-><init>(Lcom/swmansion/reanimated/NativeProxy;)V

    .line 45
    .line 46
    .line 47
    iput-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->mountListener:Lcom/swmansion/reanimated/NativeProxy$mountListener$1;

    .line 48
    .line 49
    new-instance v0, Lbv1;

    .line 50
    .line 51
    invoke-direct {v0, p0, v1}, Lbv1;-><init>(Lcom/swmansion/reanimated/NativeProxy;B)V

    .line 52
    .line 53
    .line 54
    new-instance v1, Lxt2;

    .line 55
    .line 56
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 57
    .line 58
    .line 59
    iput-object v1, p0, Lcom/swmansion/reanimated/NativeProxy;->mountingManager$delegate:Lkotlin/Lazy;

    .line 60
    .line 61
    new-instance v0, Lbv1;

    .line 62
    .line 63
    const/4 v1, 0x1

    .line 64
    invoke-direct {v0, p0, v1}, Lbv1;-><init>(Lcom/swmansion/reanimated/NativeProxy;B)V

    .line 65
    .line 66
    .line 67
    new-instance v1, Lxt2;

    .line 68
    .line 69
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 70
    .line 71
    .line 72
    iput-object v1, p0, Lcom/swmansion/reanimated/NativeProxy;->updatePropsSynchronouslyMethod$delegate:Lkotlin/Lazy;

    .line 73
    .line 74
    new-instance v0, Lbv1;

    .line 75
    .line 76
    const/4 v1, 0x2

    .line 77
    invoke-direct {v0, p0, v1}, Lbv1;-><init>(Lcom/swmansion/reanimated/NativeProxy;B)V

    .line 78
    .line 79
    .line 80
    new-instance v2, Lxt2;

    .line 81
    .line 82
    invoke-direct {v2, v0}, Lxt2;-><init>(Lsy0;)V

    .line 83
    .line 84
    .line 85
    iput-object v2, p0, Lcom/swmansion/reanimated/NativeProxy;->getViewExistsMethod$delegate:Lkotlin/Lazy;

    .line 86
    .line 87
    invoke-virtual {p1}, Lcom/facebook/react/bridge/ReactContext;->assertOnJSQueueThread()V

    .line 88
    .line 89
    .line 90
    new-instance v0, Ljava/lang/ref/WeakReference;

    .line 91
    .line 92
    invoke-direct {v0, p1}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 93
    .line 94
    .line 95
    iput-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->mContext:Ljava/lang/ref/WeakReference;

    .line 96
    .line 97
    new-instance v2, Lcom/swmansion/reanimated/sensor/ReanimatedSensorContainer;

    .line 98
    .line 99
    invoke-direct {v2, v0}, Lcom/swmansion/reanimated/sensor/ReanimatedSensorContainer;-><init>(Ljava/lang/ref/WeakReference;)V

    .line 100
    .line 101
    .line 102
    iput-object v2, p0, Lcom/swmansion/reanimated/NativeProxy;->reanimatedSensorContainer:Lcom/swmansion/reanimated/sensor/ReanimatedSensorContainer;

    .line 103
    .line 104
    new-instance v2, Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;

    .line 105
    .line 106
    invoke-direct {v2, v0}, Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;-><init>(Ljava/lang/ref/WeakReference;)V

    .line 107
    .line 108
    .line 109
    iput-object v2, p0, Lcom/swmansion/reanimated/NativeProxy;->keyboardAnimationManager:Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;

    .line 110
    .line 111
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->addDevMenuOption()V

    .line 112
    .line 113
    .line 114
    const/4 v0, 0x0

    .line 115
    :try_start_0
    const-class v2, Lcom/swmansion/gesturehandler/react/RNGestureHandlerModule;

    .line 116
    .line 117
    sget-object v3, Lcom/swmansion/gesturehandler/react/RNGestureHandlerModule;->Companion:Lcom/swmansion/gesturehandler/react/RNGestureHandlerModule$Companion;

    .line 118
    .line 119
    invoke-virtual {p1, v2}, Lcom/facebook/react/bridge/ReactContext;->getNativeModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/NativeModule;

    .line 120
    .line 121
    .line 122
    move-result-object v2

    .line 123
    check-cast v2, Lcom/swmansion/common/GestureHandlerStateManager;
    :try_end_0
    .catch Ljava/lang/ClassCastException; {:try_start_0 .. :try_end_0} :catch_0
    .catch Ljava/lang/ClassNotFoundException; {:try_start_0 .. :try_end_0} :catch_0

    .line 124
    .line 125
    move-object v0, v2

    .line 126
    :catch_0
    iput-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->gestureHandlerStateManager:Lcom/swmansion/common/GestureHandlerStateManager;

    .line 127
    .line 128
    iput-object p2, p0, Lcom/swmansion/reanimated/NativeProxy;->mNodesManager:Lcom/swmansion/reanimated/NodesManager;

    .line 129
    .line 130
    invoke-static {p1, v1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getUIManager(Lcom/facebook/react/bridge/ReactContext;I)Lcom/facebook/react/bridge/UIManager;

    .line 131
    .line 132
    .line 133
    move-result-object p2

    .line 134
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 135
    .line 136
    .line 137
    check-cast p2, Lcom/facebook/react/fabric/FabricUIManager;

    .line 138
    .line 139
    iput-object p2, p0, Lcom/swmansion/reanimated/NativeProxy;->mFabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 140
    .line 141
    new-instance v0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;

    .line 142
    .line 143
    iget-object v1, p0, Lcom/swmansion/reanimated/NativeProxy;->mContext:Ljava/lang/ref/WeakReference;

    .line 144
    .line 145
    invoke-direct {v0, p2, v1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;-><init>(Lcom/facebook/react/fabric/FabricUIManager;Ljava/lang/ref/WeakReference;)V

    .line 146
    .line 147
    .line 148
    iput-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->pseudoSelectorManager:Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;

    .line 149
    .line 150
    new-instance v0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 151
    .line 152
    iget-object v1, p0, Lcom/swmansion/reanimated/NativeProxy;->mContext:Ljava/lang/ref/WeakReference;

    .line 153
    .line 154
    new-instance v2, Lcom/swmansion/reanimated/NativeProxy$1;

    .line 155
    .line 156
    invoke-direct {v2, p0}, Lcom/swmansion/reanimated/NativeProxy$1;-><init>(Ljava/lang/Object;)V

    .line 157
    .line 158
    .line 159
    invoke-direct {v0, p2, v1, v2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;-><init>(Lcom/facebook/react/fabric/FabricUIManager;Ljava/lang/ref/WeakReference;Lsy0;)V

    .line 160
    .line 161
    .line 162
    iput-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->cssPlatformTransitionsManager:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 163
    .line 164
    invoke-virtual {p1}, Lcom/facebook/react/bridge/ReactContext;->getJSCallInvokerHolder()Lcom/facebook/react/turbomodule/core/interfaces/CallInvokerHolder;

    .line 165
    .line 166
    .line 167
    move-result-object v0

    .line 168
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 169
    .line 170
    .line 171
    check-cast v0, Lcom/facebook/react/turbomodule/core/CallInvokerHolderImpl;

    .line 172
    .line 173
    invoke-virtual {p1}, Lcom/facebook/react/bridge/ReactContext;->getJavaScriptContextHolder()Lcom/facebook/react/bridge/JavaScriptContextHolder;

    .line 174
    .line 175
    .line 176
    move-result-object p1

    .line 177
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 178
    .line 179
    .line 180
    invoke-virtual {p1}, Lcom/facebook/react/bridge/JavaScriptContextHolder;->get()J

    .line 181
    .line 182
    .line 183
    move-result-wide v1

    .line 184
    invoke-direct {p0, v1, v2, v0, p2}, Lcom/swmansion/reanimated/NativeProxy;->initHybrid(JLcom/facebook/react/turbomodule/core/CallInvokerHolderImpl;Lcom/facebook/react/fabric/FabricUIManager;)Lcom/facebook/jni/HybridData;

    .line 185
    .line 186
    .line 187
    move-result-object p1

    .line 188
    iput-object p1, p0, Lcom/swmansion/reanimated/NativeProxy;->mHybridData:Lcom/facebook/jni/HybridData;

    .line 189
    .line 190
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->hasSynchronousWritesTracker()Z

    .line 191
    .line 192
    .line 193
    move-result p1

    .line 194
    iput-boolean p1, p0, Lcom/swmansion/reanimated/NativeProxy;->tracksSynchronousWrites:Z

    .line 195
    .line 196
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->isAnimationBackendEnabled()Z

    .line 197
    .line 198
    .line 199
    move-result p1

    .line 200
    iput-boolean p1, p0, Lcom/swmansion/reanimated/NativeProxy;->usesAnimationBackend:Z

    .line 201
    .line 202
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mountListener:Lcom/swmansion/reanimated/NativeProxy$mountListener$1;

    .line 203
    .line 204
    invoke-virtual {p2, p0}, Lcom/facebook/react/fabric/FabricUIManager;->addUIManagerEventListener(Lcom/facebook/react/bridge/UIManagerListener;)V

    .line 205
    .line 206
    .line 207
    return-void
.end method

.method public static synthetic a(Landroid/view/ViewParent;)Landroid/view/ViewParent;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->endViewTransitions$lambda$0(Landroid/view/ViewParent;)Landroid/view/ViewParent;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$getMInvalidated$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/atomic/AtomicBoolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mInvalidated:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getMNativeStateLock$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/locks/ReentrantReadWriteLock;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mNativeStateLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getPendingViewTransitionReleases$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/ConcurrentHashMap;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->pendingViewTransitionReleases:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getTracksSynchronousWrites$p(Lcom/swmansion/reanimated/NativeProxy;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/reanimated/NativeProxy;->tracksSynchronousWrites:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$releasePendingViewTransitions(Lcom/swmansion/reanimated/NativeProxy;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->releasePendingViewTransitions()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$rewriteSynchronousProps(Lcom/swmansion/reanimated/NativeProxy;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->rewriteSynchronousProps()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final addDevMenuOption()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->mContext:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast v0, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 11
    .line 12
    new-instance v1, Lie0;

    .line 13
    .line 14
    const/16 v2, 0xb

    .line 15
    .line 16
    invoke-direct {v1, p0, v2}, Lie0;-><init>(Ljava/lang/Object;B)V

    .line 17
    .line 18
    .line 19
    invoke-static {v0, v1}, Lcom/swmansion/reanimated/DevMenuUtils;->addDevMenuOption(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/devsupport/interfaces/DevOptionHandler;)V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method private static final addDevMenuOption$lambda$0(Lcom/swmansion/reanimated/NativeProxy;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->toggleSlowAnimations()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Lcom/swmansion/reanimated/NativeProxy;)Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->getViewExistsMethod_delegate$lambda$0(Lcom/swmansion/reanimated/NativeProxy;)Ljava/lang/reflect/Method;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic c(Lcom/swmansion/reanimated/NativeProxy;ILcom/facebook/react/bridge/JavaOnlyMap;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/reanimated/NativeProxy;->synchronouslyUpdateUIProps$lambda$0(Lcom/swmansion/reanimated/NativeProxy;ILcom/facebook/react/bridge/JavaOnlyMap;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic d(Ljava/lang/Class;)Ljava/lang/Class;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->isScreenContainer$lambda$0(Ljava/lang/Class;)Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic e(Lcom/swmansion/reanimated/NativeProxy;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->addDevMenuOption$lambda$0(Lcom/swmansion/reanimated/NativeProxy;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final endViewTransitions(Landroid/view/View;)V
    .locals 5

    .line 85
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    move-result-object v0

    instance-of v1, v0, Landroid/view/ViewGroup;

    const/4 v2, 0x0

    if-eqz v1, :cond_0

    check-cast v0, Landroid/view/ViewGroup;

    goto :goto_0

    :cond_0
    move-object v0, v2

    :goto_0
    if-nez v0, :cond_1

    return-void

    .line 86
    :cond_1
    new-instance v1, Lcf1;

    const/16 v3, 0xd

    invoke-direct {v1, v3}, Lcf1;-><init>(B)V

    invoke-static {v1, v0}, Lxj2;->d(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;)Luj2;

    move-result-object v1

    .line 87
    invoke-interface {v1}, Luj2;->iterator()Ljava/util/Iterator;

    move-result-object v1

    const/4 v3, 0x0

    :cond_2
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    move-result v4

    if-eqz v4, :cond_3

    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    add-int/lit8 v3, v3, 0x1

    if-gez v3, :cond_2

    invoke-static {}, Lq20;->k()V

    throw v2

    .line 88
    :cond_3
    invoke-direct {p0, v0, p1, v3}, Lcom/swmansion/reanimated/NativeProxy;->endViewTransitions(Landroid/view/ViewGroup;Landroid/view/View;I)V

    return-void
.end method

.method private final endViewTransitions(Landroid/view/ViewGroup;Landroid/view/View;I)V
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    :goto_0
    if-ge v0, p3, :cond_0

    .line 3
    .line 4
    :try_start_0
    invoke-virtual {p1, p2}, Landroid/view/ViewGroup;->endViewTransition(Landroid/view/View;)V
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 5
    .line 6
    .line 7
    add-int/lit8 v0, v0, 0x1

    .line 8
    .line 9
    goto :goto_0

    .line 10
    :catch_0
    move-exception v0

    .line 11
    invoke-virtual {p2}, Landroid/view/View;->getId()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    invoke-virtual {p1}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    new-instance v2, Ljava/lang/StringBuilder;

    .line 24
    .line 25
    const-string v3, "Failed to end the view transition of "

    .line 26
    .line 27
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string v1, " in "

    .line 34
    .line 35
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p1

    .line 45
    const-string v1, "Reanimated"

    .line 46
    .line 47
    invoke-static {v1, p1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 48
    .line 49
    .line 50
    :cond_0
    instance-of p1, p2, Landroid/view/ViewGroup;

    .line 51
    .line 52
    if-eqz p1, :cond_1

    .line 53
    .line 54
    invoke-direct {p0, p2}, Lcom/swmansion/reanimated/NativeProxy;->isScreenContainer(Landroid/view/View;)Z

    .line 55
    .line 56
    .line 57
    move-result p1

    .line 58
    if-nez p1, :cond_1

    .line 59
    .line 60
    check-cast p2, Landroid/view/ViewGroup;

    .line 61
    .line 62
    new-instance p1, Lx;

    .line 63
    .line 64
    const/4 v0, 0x7

    .line 65
    invoke-direct {p1, p2, v0}, Lx;-><init>(Ljava/lang/Object;B)V

    .line 66
    .line 67
    .line 68
    :goto_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 69
    .line 70
    .line 71
    move-result v0

    .line 72
    if-eqz v0, :cond_1

    .line 73
    .line 74
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v0

    .line 78
    check-cast v0, Landroid/view/View;

    .line 79
    .line 80
    invoke-direct {p0, p2, v0, p3}, Lcom/swmansion/reanimated/NativeProxy;->endViewTransitions(Landroid/view/ViewGroup;Landroid/view/View;I)V

    .line 81
    .line 82
    .line 83
    goto :goto_1

    .line 84
    :cond_1
    return-void
.end method

.method private static final endViewTransitions$lambda$0(Landroid/view/ViewParent;)Landroid/view/ViewParent;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p0}, Landroid/view/ViewParent;->getParent()Landroid/view/ViewParent;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method public static synthetic f(Lcom/swmansion/reanimated/NativeProxy;)Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->updatePropsSynchronouslyMethod_delegate$lambda$0(Lcom/swmansion/reanimated/NativeProxy;)Ljava/lang/reflect/Method;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final native flushDeferredOperationsCpp()V
.end method

.method public static synthetic g(Lcom/swmansion/reanimated/NativeProxy;Lsy0;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/reanimated/NativeProxy;->registerEventHandler$lambda$0(Lcom/swmansion/reanimated/NativeProxy;Lsy0;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic getCppVersion$annotations()V
    .locals 0

    .line 1
    return-void
.end method

.method private final getGetViewExistsMethod()Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->getViewExistsMethod$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/reflect/Method;

    .line 8
    .line 9
    return-object p0
.end method

.method private static synthetic getMHybridData$annotations()V
    .locals 0

    .line 1
    return-void
.end method

.method private static synthetic getMountListener$annotations()V
    .locals 0

    .line 1
    return-void
.end method

.method private final getMountingManager()Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mountingManager$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    return-object p0
.end method

.method private final getUpdatePropsSynchronouslyMethod()Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->updatePropsSynchronouslyMethod$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/reflect/Method;

    .line 8
    .line 9
    return-object p0
.end method

.method private static final getViewExistsMethod_delegate$lambda$0(Lcom/swmansion/reanimated/NativeProxy;)Ljava/lang/reflect/Method;
    .locals 2

    .line 1
    :try_start_0
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->getMountingManager()Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    const-string v0, "getViewExists"

    .line 10
    .line 11
    sget-object v1, Ljava/lang/Integer;->TYPE:Ljava/lang/Class;

    .line 12
    .line 13
    filled-new-array {v1}, [Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-virtual {p0, v0, v1}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 18
    .line 19
    .line 20
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 21
    goto :goto_0

    .line 22
    :catchall_0
    move-exception p0

    .line 23
    new-instance v0, Lye2;

    .line 24
    .line 25
    invoke-direct {v0, p0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 26
    .line 27
    .line 28
    move-object p0, v0

    .line 29
    :goto_0
    nop

    .line 30
    instance-of v0, p0, Lye2;

    .line 31
    .line 32
    if-eqz v0, :cond_0

    .line 33
    .line 34
    const/4 p0, 0x0

    .line 35
    :cond_0
    check-cast p0, Ljava/lang/reflect/Method;

    .line 36
    .line 37
    return-object p0
.end method

.method public static synthetic h(Lcom/swmansion/reanimated/NativeProxy;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->mountingManager_delegate$lambda$0(Lcom/swmansion/reanimated/NativeProxy;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final native hasSynchronousWritesTracker()Z
.end method

.method private final ifNotInvalidated(Ljava/lang/Object;Lsy0;)Ljava/lang/Object;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Ljava/lang/Object;",
            ">(TT;",
            "Lsy0;",
            ")TT;"
        }
    .end annotation

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMNativeStateLock$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->tryLock()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-nez v1, :cond_0

    .line 14
    .line 15
    return-object p1

    .line 16
    :cond_0
    :try_start_0
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMInvalidated$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 21
    .line 22
    .line 23
    move-result p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 24
    if-eqz p0, :cond_1

    .line 25
    .line 26
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 27
    .line 28
    .line 29
    return-object p1

    .line 30
    :cond_1
    :try_start_1
    invoke-interface {p2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 34
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 35
    .line 36
    .line 37
    return-object p0

    .line 38
    :catchall_0
    move-exception p0

    .line 39
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 40
    .line 41
    .line 42
    throw p0
.end method

.method private final native initHybrid(JLcom/facebook/react/turbomodule/core/CallInvokerHolderImpl;Lcom/facebook/react/fabric/FabricUIManager;)Lcom/facebook/jni/HybridData;
.end method

.method private final native invalidateCpp()V
.end method

.method private final native isAnimationBackendEnabled()Z
.end method

.method private final native isAnyHandlerWaitingForEventCpp(Ljava/lang/String;I)Z
.end method

.method private final isScreenContainer(Landroid/view/View;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    new-instance p1, Lcf1;

    .line 6
    .line 7
    const/16 v0, 0xe

    .line 8
    .line 9
    invoke-direct {p1, v0}, Lcf1;-><init>(B)V

    .line 10
    .line 11
    .line 12
    invoke-static {p1, p0}, Lxj2;->d(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;)Luj2;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-interface {p0}, Luj2;->iterator()Ljava/util/Iterator;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    :cond_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    if-eqz p1, :cond_1

    .line 25
    .line 26
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    check-cast p1, Ljava/lang/Class;

    .line 31
    .line 32
    invoke-virtual {p1}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    const-string v0, "com.swmansion.rnscreens.ScreenContainer"

    .line 37
    .line 38
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    move-result p1

    .line 42
    if-eqz p1, :cond_0

    .line 43
    .line 44
    const/4 p0, 0x1

    .line 45
    return p0

    .line 46
    :cond_1
    const/4 p0, 0x0

    .line 47
    return p0
.end method

.method private static final isScreenContainer$lambda$0(Ljava/lang/Class;)Ljava/lang/Class;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Ljava/lang/Class;->getSuperclass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method private static final mountingManager_delegate$lambda$0(Lcom/swmansion/reanimated/NativeProxy;)Ljava/lang/Object;
    .locals 2

    .line 1
    const-class v0, Lcom/facebook/react/fabric/FabricUIManager;

    .line 2
    .line 3
    const-string v1, "mMountingManager"

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    const/4 v1, 0x1

    .line 10
    invoke-virtual {v0, v1}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mFabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 14
    .line 15
    invoke-virtual {v0, p0}, Ljava/lang/reflect/Field;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0
.end method

.method private final native performNonLayoutOperationsCpp()Z
.end method

.method private final native performOperationsCpp()V
.end method

.method private static final registerEventHandler$lambda$0(Lcom/swmansion/reanimated/NativeProxy;Lsy0;)Ln13;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMNativeStateLock$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->tryLock()Z

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    if-eqz v1, :cond_1

    .line 17
    .line 18
    :try_start_0
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMInvalidated$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    if-nez p0, :cond_0

    .line 27
    .line 28
    invoke-interface {p1}, Lsy0;->invoke()Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 29
    .line 30
    .line 31
    :cond_0
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 32
    .line 33
    .line 34
    :cond_1
    sget-object p0, Ln13;->a:Ln13;

    .line 35
    .line 36
    return-object p0

    .line 37
    :catchall_0
    move-exception p0

    .line 38
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 39
    .line 40
    .line 41
    throw p0
.end method

.method private final releasePendingViewTransitions()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->pendingViewTransitionReleases:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->entrySet()Ljava/util/Set;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_2

    .line 16
    .line 17
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    check-cast v1, Ljava/util/Map$Entry;

    .line 25
    .line 26
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    check-cast v2, Ljava/lang/Integer;

    .line 34
    .line 35
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    check-cast v1, Lcom/swmansion/reanimated/NativeProxy$CarrierBatch;

    .line 43
    .line 44
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 45
    .line 46
    .line 47
    move-result v3

    .line 48
    invoke-direct {p0, v3}, Lcom/swmansion/reanimated/NativeProxy;->resolveViewOrNull(I)Landroid/view/View;

    .line 49
    .line 50
    .line 51
    move-result-object v3

    .line 52
    if-eqz v3, :cond_1

    .line 53
    .line 54
    invoke-direct {p0, v3}, Lcom/swmansion/reanimated/NativeProxy;->endViewTransitions(Landroid/view/View;)V

    .line 55
    .line 56
    .line 57
    sget-object v3, Lcom/swmansion/reanimated/NativeProxy$CarrierBatch;->IN_NEXT_DISPATCH:Lcom/swmansion/reanimated/NativeProxy$CarrierBatch;

    .line 58
    .line 59
    if-ne v1, v3, :cond_0

    .line 60
    .line 61
    :cond_1
    iget-object v3, p0, Lcom/swmansion/reanimated/NativeProxy;->pendingViewTransitionReleases:Ljava/util/concurrent/ConcurrentHashMap;

    .line 62
    .line 63
    invoke-virtual {v3, v2, v1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_2
    return-void
.end method

.method private final resolveViewOrNull(I)Landroid/view/View;
    .locals 0

    .line 1
    :try_start_0
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mFabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/facebook/react/fabric/FabricUIManager;->resolveView(I)Landroid/view/View;

    .line 4
    .line 5
    .line 6
    move-result-object p0
    :try_end_0
    .catch Lcom/facebook/react/uimanager/IllegalViewOperationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 7
    return-object p0

    .line 8
    :catch_0
    const/4 p0, 0x0

    .line 9
    return-object p0
.end method

.method private final native rewriteSynchronousProps()V
.end method

.method private static final synchronouslyUpdateUIProps$lambda$0(Lcom/swmansion/reanimated/NativeProxy;ILcom/facebook/react/bridge/JavaOnlyMap;)Ln13;
    .locals 4

    .line 1
    sget-object v0, Ln13;->a:Ln13;

    .line 2
    .line 3
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    :try_start_0
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->getGetViewExistsMethod()Ljava/lang/reflect/Method;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->getMountingManager()Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v2

    .line 16
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 17
    .line 18
    .line 19
    move-result-object v3

    .line 20
    filled-new-array {v3}, [Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    invoke-virtual {v1, v2, v3}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    sget-object v2, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 29
    .line 30
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    goto :goto_0

    .line 35
    :cond_0
    const/4 v1, 0x0

    .line 36
    :goto_0
    if-eqz v1, :cond_1

    .line 37
    .line 38
    return-object v0

    .line 39
    :cond_1
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->getUpdatePropsSynchronouslyMethod()Ljava/lang/reflect/Method;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->getMountingManager()Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 48
    .line 49
    .line 50
    move-result-object v2

    .line 51
    filled-new-array {v2, p2}, [Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object p2

    .line 55
    invoke-virtual {v1, p0, p2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 56
    .line 57
    .line 58
    goto :goto_1

    .line 59
    :catch_0
    move-exception p0

    .line 60
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 61
    .line 62
    .line 63
    move-result-object p2

    .line 64
    if-eqz p2, :cond_2

    .line 65
    .line 66
    move-object p0, p2

    .line 67
    :cond_2
    new-instance p2, Ljava/lang/StringBuilder;

    .line 68
    .line 69
    const-string v1, "synchronouslyUpdateUIProps failed for tag "

    .line 70
    .line 71
    invoke-direct {p2, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    const-string p1, ": "

    .line 78
    .line 79
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    const-string p1, "Reanimated"

    .line 90
    .line 91
    invoke-static {p1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 92
    .line 93
    .line 94
    :goto_1
    return-object v0
.end method

.method private final toggleSlowAnimations()V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/reanimated/NativeProxy;->slowAnimationsEnabled:Z

    .line 2
    .line 3
    xor-int/lit8 v1, v0, 0x1

    .line 4
    .line 5
    iput-boolean v1, p0, Lcom/swmansion/reanimated/NativeProxy;->slowAnimationsEnabled:Z

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 10
    .line 11
    .line 12
    move-result-wide v0

    .line 13
    iput-wide v0, p0, Lcom/swmansion/reanimated/NativeProxy;->firstUptime:J

    .line 14
    .line 15
    :cond_0
    iget-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->mNodesManager:Lcom/swmansion/reanimated/NodesManager;

    .line 16
    .line 17
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    iget-boolean v1, p0, Lcom/swmansion/reanimated/NativeProxy;->slowAnimationsEnabled:Z

    .line 21
    .line 22
    iget v2, p0, Lcom/swmansion/reanimated/NativeProxy;->animationsDragFactor:I

    .line 23
    .line 24
    invoke-virtual {v0, v1, v2}, Lcom/swmansion/reanimated/NodesManager;->enableSlowAnimations(ZI)V

    .line 25
    .line 26
    .line 27
    iget-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->cssPlatformTransitionsManager:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 28
    .line 29
    iget-boolean v1, p0, Lcom/swmansion/reanimated/NativeProxy;->slowAnimationsEnabled:Z

    .line 30
    .line 31
    iget v2, p0, Lcom/swmansion/reanimated/NativeProxy;->animationsDragFactor:I

    .line 32
    .line 33
    invoke-virtual {v0, v1, v2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->enableSlowAnimations(ZI)V

    .line 34
    .line 35
    .line 36
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMNativeStateLock$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->tryLock()Z

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    if-nez v1, :cond_1

    .line 49
    .line 50
    return-void

    .line 51
    :cond_1
    :try_start_0
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMInvalidated$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 52
    .line 53
    .line 54
    move-result-object v1

    .line 55
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 56
    .line 57
    .line 58
    move-result v1

    .line 59
    if-nez v1, :cond_2

    .line 60
    .line 61
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->toggleSlowAnimationsOnUIRuntime()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 62
    .line 63
    .line 64
    :cond_2
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 65
    .line 66
    .line 67
    return-void

    .line 68
    :catchall_0
    move-exception p0

    .line 69
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 70
    .line 71
    .line 72
    throw p0
.end method

.method private final native toggleSlowAnimationsOnUIRuntime()V
.end method

.method private static final updatePropsSynchronouslyMethod_delegate$lambda$0(Lcom/swmansion/reanimated/NativeProxy;)Ljava/lang/reflect/Method;
    .locals 6

    .line 1
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->getMountingManager()Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0}, Ljava/lang/Class;->getMethods()[Ljava/lang/reflect/Method;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    array-length v0, p0

    .line 17
    const/4 v1, 0x0

    .line 18
    move v2, v1

    .line 19
    :goto_0
    if-ge v2, v0, :cond_1

    .line 20
    .line 21
    aget-object v3, p0, v2

    .line 22
    .line 23
    invoke-virtual {v3}, Ljava/lang/reflect/Method;->getName()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v4

    .line 27
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    const-string v5, "updatePropsSynchronously"

    .line 31
    .line 32
    invoke-static {v4, v5, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 33
    .line 34
    .line 35
    move-result v4

    .line 36
    if-eqz v4, :cond_0

    .line 37
    .line 38
    invoke-virtual {v3}, Ljava/lang/reflect/Method;->getParameterTypes()[Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    move-result-object v4

    .line 42
    array-length v4, v4

    .line 43
    const/4 v5, 0x2

    .line 44
    if-ne v4, v5, :cond_0

    .line 45
    .line 46
    const/4 p0, 0x1

    .line 47
    invoke-virtual {v3, p0}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V

    .line 48
    .line 49
    .line 50
    return-object v3

    .line 51
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_1
    new-instance p0, Ljava/util/NoSuchElementException;

    .line 55
    .line 56
    const-string v0, "Array contains no element matching the predicate."

    .line 57
    .line 58
    invoke-direct {p0, v0}, Ljava/util/NoSuchElementException;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    throw p0
.end method


# virtual methods
.method public final attachPseudoSelector(IILcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->pseudoSelectorManager:Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->attach(IILcom/swmansion/reanimated/nativeProxy/PseudoSelectorCallback;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final checkCppVersion()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->cppVersion:Ljava/lang/String;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/swmansion/reanimated/NativeProxy;->getReanimatedJavaVersion()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    iget-object v1, p0, Lcom/swmansion/reanimated/NativeProxy;->cppVersion:Ljava/lang/String;

    .line 10
    .line 11
    invoke-static {v1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->cppVersion:Ljava/lang/String;

    .line 19
    .line 20
    const-string v1, " vs. "

    .line 21
    .line 22
    const-string v2, " respectively). See https://docs.swmansion.com/react-native-reanimated/docs/guides/troubleshooting#mismatch-between-java-code-version-and-c-code-version for more information."

    .line 23
    .line 24
    const-string v3, "[Reanimated] Mismatch between Java code version and C++ code version ("

    .line 25
    .line 26
    invoke-static {v3, v0, v1, p0, v2}, Les2;->k(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-static {p0}, Lp42;->m(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :cond_1
    const-string p0, "[Reanimated] Java side failed to resolve C++ code version. See https://docs.swmansion.com/react-native-reanimated/docs/guides/troubleshooting#java-side-failed-to-resolve-c-code-version for more information."

    .line 35
    .line 36
    invoke-static {p0}, Lp42;->m(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    return-void
.end method

.method public final cssAnimateTransition(IIDDDDIZ)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->cssPlatformTransitionsManager:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 2
    .line 3
    invoke-virtual/range {p0 .. p12}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->animateTransition(IIDDDDIZ)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final cssDefineEasing(II[F[F)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->cssPlatformTransitionsManager:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 8
    .line 9
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->defineEasing(II[F[F)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final cssRemoveTransition(II)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->cssPlatformTransitionsManager:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->removeTransition(II)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final cssUndefineEasing(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->cssPlatformTransitionsManager:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->undefineEasing(I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final deferLayoutOperations()V
    .locals 0

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->assertOnUiThread()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mNodesManager:Lcom/swmansion/reanimated/NodesManager;

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/swmansion/reanimated/NodesManager;->deferLayoutOperations$com_dsh_mobile_react_native_reanimated_release()V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final detachPseudoSelector(II)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->pseudoSelectorManager:Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->detach(II)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final flushDeferredOperations()V
    .locals 2

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMNativeStateLock$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->tryLock()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-nez v1, :cond_0

    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    :try_start_0
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMInvalidated$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    if-nez v1, :cond_1

    .line 25
    .line 26
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->flushDeferredOperationsCpp()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 27
    .line 28
    .line 29
    :cond_1
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :catchall_0
    move-exception p0

    .line 34
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 35
    .line 36
    .line 37
    throw p0
.end method

.method public final getAnimationTimestamp()J
    .locals 6

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/reanimated/NativeProxy;->slowAnimationsEnabled:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/swmansion/reanimated/NativeProxy;->firstUptime:J

    .line 6
    .line 7
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 8
    .line 9
    .line 10
    move-result-wide v2

    .line 11
    iget-wide v4, p0, Lcom/swmansion/reanimated/NativeProxy;->firstUptime:J

    .line 12
    .line 13
    sub-long/2addr v2, v4

    .line 14
    iget p0, p0, Lcom/swmansion/reanimated/NativeProxy;->animationsDragFactor:I

    .line 15
    .line 16
    int-to-long v4, p0

    .line 17
    div-long/2addr v2, v4

    .line 18
    add-long/2addr v2, v0

    .line 19
    return-wide v2

    .line 20
    :cond_0
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 21
    .line 22
    .line 23
    move-result-wide v0

    .line 24
    return-wide v0
.end method

.method public final getCppVersion()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->cppVersion:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHybridData()Lcom/facebook/jni/HybridData;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mHybridData:Lcom/facebook/jni/HybridData;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getIsReducedMotion()Z
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mContext:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 11
    .line 12
    invoke-virtual {p0}, Landroid/content/Context;->getContentResolver()Landroid/content/ContentResolver;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    const-string v0, "transition_animation_scale"

    .line 20
    .line 21
    const/high16 v1, 0x3f800000    # 1.0f

    .line 22
    .line 23
    invoke-static {p0, v0, v1}, Landroid/provider/Settings$Global;->getFloat(Landroid/content/ContentResolver;Ljava/lang/String;F)F

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    const/4 v0, 0x0

    .line 28
    cmpg-float p0, p0, v0

    .line 29
    .line 30
    if-nez p0, :cond_0

    .line 31
    .line 32
    const/4 p0, 0x1

    .line 33
    return p0

    .line 34
    :cond_0
    const/4 p0, 0x0

    .line 35
    return p0
.end method

.method public final getMContext()Ljava/lang/ref/WeakReference;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/ref/WeakReference<",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mContext:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMFabricUIManager()Lcom/facebook/react/fabric/FabricUIManager;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mFabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMNodesManager()Lcom/swmansion/reanimated/NodesManager;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mNodesManager:Lcom/swmansion/reanimated/NodesManager;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getReanimatedJavaVersion()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "4.8.1"

    .line 2
    .line 3
    return-object p0
.end method

.method public final getUsesAnimationBackend$com_dsh_mobile_react_native_reanimated_release()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/reanimated/NativeProxy;->usesAnimationBackend:Z

    .line 2
    .line 3
    return p0
.end method

.method public final native installJSIBindings()V
.end method

.method public final invalidate()V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->mInvalidated:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    iget-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->mFabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/reanimated/NativeProxy;->mountListener:Lcom/swmansion/reanimated/NativeProxy$mountListener$1;

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Lcom/facebook/react/fabric/FabricUIManager;->removeUIManagerEventListener(Lcom/facebook/react/bridge/UIManagerListener;)V

    .line 16
    .line 17
    .line 18
    iget-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->pseudoSelectorManager:Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;

    .line 19
    .line 20
    invoke-virtual {v0}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->invalidate()V

    .line 21
    .line 22
    .line 23
    iget-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->cssPlatformTransitionsManager:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 24
    .line 25
    invoke-virtual {v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->invalidate()V

    .line 26
    .line 27
    .line 28
    iget-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->mNativeStateLock:Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->getWriteHoldCount()I

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    const/4 v3, 0x0

    .line 39
    if-nez v2, :cond_1

    .line 40
    .line 41
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->getReadHoldCount()I

    .line 42
    .line 43
    .line 44
    move-result v2

    .line 45
    goto :goto_0

    .line 46
    :cond_1
    move v2, v3

    .line 47
    :goto_0
    move v4, v3

    .line 48
    :goto_1
    if-ge v4, v2, :cond_2

    .line 49
    .line 50
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 51
    .line 52
    .line 53
    add-int/lit8 v4, v4, 0x1

    .line 54
    .line 55
    goto :goto_1

    .line 56
    :cond_2
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->writeLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->lock()V

    .line 61
    .line 62
    .line 63
    :try_start_0
    iget-object v4, p0, Lcom/swmansion/reanimated/NativeProxy;->mHybridData:Lcom/facebook/jni/HybridData;

    .line 64
    .line 65
    invoke-virtual {v4}, Lcom/facebook/jni/HybridData;->isValid()Z

    .line 66
    .line 67
    .line 68
    move-result v4

    .line 69
    if-eqz v4, :cond_3

    .line 70
    .line 71
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->invalidateCpp()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 72
    .line 73
    .line 74
    :cond_3
    :goto_2
    if-ge v3, v2, :cond_4

    .line 75
    .line 76
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 77
    .line 78
    .line 79
    add-int/lit8 v3, v3, 0x1

    .line 80
    .line 81
    goto :goto_2

    .line 82
    :cond_4
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->unlock()V

    .line 83
    .line 84
    .line 85
    return-void

    .line 86
    :catchall_0
    move-exception p0

    .line 87
    :goto_3
    if-ge v3, v2, :cond_5

    .line 88
    .line 89
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->lock()V

    .line 90
    .line 91
    .line 92
    add-int/lit8 v3, v3, 0x1

    .line 93
    .line 94
    goto :goto_3

    .line 95
    :cond_5
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$WriteLock;->unlock()V

    .line 96
    .line 97
    .line 98
    throw p0
.end method

.method public final isAnyHandlerWaitingForEvent(Ljava/lang/String;I)Z
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMNativeStateLock$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->tryLock()Z

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    const/4 v2, 0x0

    .line 17
    if-nez v1, :cond_0

    .line 18
    .line 19
    return v2

    .line 20
    :cond_0
    :try_start_0
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMInvalidated$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 25
    .line 26
    .line 27
    move-result v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 28
    if-eqz v1, :cond_1

    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 31
    .line 32
    .line 33
    return v2

    .line 34
    :cond_1
    :try_start_1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/reanimated/NativeProxy;->isAnyHandlerWaitingForEventCpp(Ljava/lang/String;I)Z

    .line 35
    .line 36
    .line 37
    move-result p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 38
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 39
    .line 40
    .line 41
    return p0

    .line 42
    :catchall_0
    move-exception p0

    .line 43
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 44
    .line 45
    .line 46
    throw p0
.end method

.method public final isSensorAvailable(I)Z
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->reanimatedSensorContainer:Lcom/swmansion/reanimated/sensor/ReanimatedSensorContainer;

    .line 2
    .line 3
    sget-object v0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;->Companion:Lcom/swmansion/reanimated/sensor/ReanimatedSensorType$Companion;

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Lcom/swmansion/reanimated/sensor/ReanimatedSensorType$Companion;->getInstanceById(I)Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    invoke-virtual {p0, p1}, Lcom/swmansion/reanimated/sensor/ReanimatedSensorContainer;->isSensorAvailable(Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;)Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    return p0
.end method

.method public final maybeFlushUIUpdatesQueue()V
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->assertOnUiThread()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->mNodesManager:Lcom/swmansion/reanimated/NodesManager;

    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0}, Lcom/swmansion/reanimated/NodesManager;->isAnimationRunning()Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mNodesManager:Lcom/swmansion/reanimated/NodesManager;

    .line 16
    .line 17
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    invoke-virtual {p0}, Lcom/swmansion/reanimated/NodesManager;->performOperationsRespectingDrawPass$com_dsh_mobile_react_native_reanimated_release()V

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void
.end method

.method public final obtainMountedViewProps(I)[D
    .locals 12

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->isOnUiThread()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    return-object v1

    .line 9
    :cond_0
    :try_start_0
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mFabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lcom/facebook/react/fabric/FabricUIManager;->resolveView(I)Landroid/view/View;

    .line 12
    .line 13
    .line 14
    move-result-object p0
    :try_end_0
    .catch Lcom/facebook/react/uimanager/IllegalViewOperationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 15
    goto :goto_0

    .line 16
    :catch_0
    move-object p0, v1

    .line 17
    :goto_0
    if-nez p0, :cond_1

    .line 18
    .line 19
    return-object v1

    .line 20
    :cond_1
    invoke-virtual {p0}, Landroid/view/View;->isAttachedToWindow()Z

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    if-nez p1, :cond_2

    .line 25
    .line 26
    return-object v1

    .line 27
    :cond_2
    invoke-virtual {p0}, Landroid/view/View;->getLeft()I

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    int-to-float p1, p1

    .line 32
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    float-to-double v0, p1

    .line 37
    invoke-virtual {p0}, Landroid/view/View;->getTop()I

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    int-to-float p1, p1

    .line 42
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 43
    .line 44
    .line 45
    move-result p1

    .line 46
    float-to-double v2, p1

    .line 47
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 48
    .line 49
    .line 50
    move-result p1

    .line 51
    int-to-float p1, p1

    .line 52
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 53
    .line 54
    .line 55
    move-result p1

    .line 56
    float-to-double v4, p1

    .line 57
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 58
    .line 59
    .line 60
    move-result p1

    .line 61
    int-to-float p1, p1

    .line 62
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 63
    .line 64
    .line 65
    move-result p1

    .line 66
    float-to-double v6, p1

    .line 67
    invoke-virtual {p0}, Landroid/view/View;->getAlpha()F

    .line 68
    .line 69
    .line 70
    move-result p1

    .line 71
    float-to-double v8, p1

    .line 72
    invoke-static {p0}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->getBackgroundColor(Landroid/view/View;)Ljava/lang/Integer;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    const/4 p1, 0x0

    .line 77
    if-eqz p0, :cond_3

    .line 78
    .line 79
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 80
    .line 81
    .line 82
    move-result p0

    .line 83
    goto :goto_1

    .line 84
    :cond_3
    move p0, p1

    .line 85
    :goto_1
    int-to-double v10, p0

    .line 86
    const/4 p0, 0x6

    .line 87
    new-array p0, p0, [D

    .line 88
    .line 89
    aput-wide v0, p0, p1

    .line 90
    .line 91
    const/4 p1, 0x1

    .line 92
    aput-wide v2, p0, p1

    .line 93
    .line 94
    const/4 p1, 0x2

    .line 95
    aput-wide v4, p0, p1

    .line 96
    .line 97
    const/4 p1, 0x3

    .line 98
    aput-wide v6, p0, p1

    .line 99
    .line 100
    const/4 p1, 0x4

    .line 101
    aput-wide v8, p0, p1

    .line 102
    .line 103
    const/4 p1, 0x5

    .line 104
    aput-wide v10, p0, p1

    .line 105
    .line 106
    return-object p0
.end method

.method public final performNonLayoutOperations()Z
    .locals 3

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMNativeStateLock$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->tryLock()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    const/4 v2, 0x0

    .line 14
    if-nez v1, :cond_0

    .line 15
    .line 16
    return v2

    .line 17
    :cond_0
    :try_start_0
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMInvalidated$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 22
    .line 23
    .line 24
    move-result v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 25
    if-eqz v1, :cond_1

    .line 26
    .line 27
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 28
    .line 29
    .line 30
    return v2

    .line 31
    :cond_1
    :try_start_1
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->performNonLayoutOperationsCpp()Z

    .line 32
    .line 33
    .line 34
    move-result p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 35
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 36
    .line 37
    .line 38
    return p0

    .line 39
    :catchall_0
    move-exception p0

    .line 40
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 41
    .line 42
    .line 43
    throw p0
.end method

.method public final performOperations()V
    .locals 2

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMNativeStateLock$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->tryLock()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-nez v1, :cond_0

    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    :try_start_0
    invoke-static {p0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMInvalidated$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    if-nez v1, :cond_1

    .line 25
    .line 26
    invoke-direct {p0}, Lcom/swmansion/reanimated/NativeProxy;->performOperationsCpp()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 27
    .line 28
    .line 29
    :cond_1
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :catchall_0
    move-exception p0

    .line 34
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 35
    .line 36
    .line 37
    throw p0
.end method

.method public final preserveMountedTags([I)Z
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->isOnUiThread()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    return v1

    .line 12
    :cond_0
    array-length v0, p1

    .line 13
    :goto_0
    if-ge v1, v0, :cond_2

    .line 14
    .line 15
    const/4 v2, -0x1

    .line 16
    :try_start_0
    iget-object v3, p0, Lcom/swmansion/reanimated/NativeProxy;->mFabricUIManager:Lcom/facebook/react/fabric/FabricUIManager;

    .line 17
    .line 18
    aget v4, p1, v1

    .line 19
    .line 20
    invoke-virtual {v3, v4}, Lcom/facebook/react/fabric/FabricUIManager;->resolveView(I)Landroid/view/View;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    if-nez v3, :cond_1

    .line 25
    .line 26
    aput v2, p1, v1
    :try_end_0
    .catch Lcom/facebook/react/uimanager/IllegalViewOperationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 27
    .line 28
    goto :goto_1

    .line 29
    :catch_0
    aput v2, p1, v1

    .line 30
    .line 31
    :cond_1
    :goto_1
    add-int/lit8 v1, v1, 0x1

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_2
    const/4 p0, 0x1

    .line 35
    return p0
.end method

.method public final registerEventHandler(Lcom/swmansion/reanimated/nativeProxy/EventHandler;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lj;

    .line 5
    .line 6
    const/16 v1, 0x18

    .line 7
    .line 8
    invoke-direct {v0, p0, v1}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p1, v0}, Lcom/swmansion/reanimated/nativeProxy/EventHandler;->setNativeCallGuard$com_dsh_mobile_react_native_reanimated_release(Lkotlin/jvm/functions/Function1;)V

    .line 12
    .line 13
    .line 14
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mNodesManager:Lcom/swmansion/reanimated/NodesManager;

    .line 15
    .line 16
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0, p1}, Lcom/swmansion/reanimated/NodesManager;->registerEventHandler(Lcom/swmansion/reanimated/nativeProxy/EventHandler;)V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public final registerSensor(IILcom/swmansion/reanimated/nativeProxy/SensorSetter;)I
    .locals 1

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->reanimatedSensorContainer:Lcom/swmansion/reanimated/sensor/ReanimatedSensorContainer;

    .line 5
    .line 6
    sget-object v0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;->Companion:Lcom/swmansion/reanimated/sensor/ReanimatedSensorType$Companion;

    .line 7
    .line 8
    invoke-virtual {v0, p1}, Lcom/swmansion/reanimated/sensor/ReanimatedSensorType$Companion;->getInstanceById(I)Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/reanimated/sensor/ReanimatedSensorContainer;->registerSensor(Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;ILcom/swmansion/reanimated/nativeProxy/SensorSetter;)I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    return p0
.end method

.method public final releaseViewTransitions([IZ)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->isOnUiThread()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    array-length v1, p1

    .line 9
    const/4 v2, 0x0

    .line 10
    move v3, v2

    .line 11
    :goto_0
    if-ge v3, v1, :cond_1

    .line 12
    .line 13
    aget v4, p1, v3

    .line 14
    .line 15
    iget-object v5, p0, Lcom/swmansion/reanimated/NativeProxy;->pendingViewTransitionReleases:Ljava/util/concurrent/ConcurrentHashMap;

    .line 16
    .line 17
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v4

    .line 21
    if-nez p2, :cond_0

    .line 22
    .line 23
    if-nez v0, :cond_0

    .line 24
    .line 25
    sget-object v6, Lcom/swmansion/reanimated/NativeProxy$CarrierBatch;->NOT_QUEUED:Lcom/swmansion/reanimated/NativeProxy$CarrierBatch;

    .line 26
    .line 27
    goto :goto_1

    .line 28
    :cond_0
    sget-object v6, Lcom/swmansion/reanimated/NativeProxy$CarrierBatch;->QUEUED:Lcom/swmansion/reanimated/NativeProxy$CarrierBatch;

    .line 29
    .line 30
    :goto_1
    invoke-interface {v5, v4, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    add-int/lit8 v3, v3, 0x1

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    if-eqz v0, :cond_3

    .line 37
    .line 38
    array-length p2, p1

    .line 39
    :goto_2
    if-ge v2, p2, :cond_3

    .line 40
    .line 41
    aget v0, p1, v2

    .line 42
    .line 43
    invoke-direct {p0, v0}, Lcom/swmansion/reanimated/NativeProxy;->resolveViewOrNull(I)Landroid/view/View;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    if-eqz v0, :cond_2

    .line 48
    .line 49
    invoke-direct {p0, v0}, Lcom/swmansion/reanimated/NativeProxy;->endViewTransitions(Landroid/view/View;)V

    .line 50
    .line 51
    .line 52
    :cond_2
    add-int/lit8 v2, v2, 0x1

    .line 53
    .line 54
    goto :goto_2

    .line 55
    :cond_3
    return-void
.end method

.method public final requestRender(Lcom/swmansion/reanimated/nativeProxy/AnimationFrameCallback;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/swmansion/reanimated/NativeProxy$requestRender$guardedCallback$1;

    .line 5
    .line 6
    invoke-direct {v0, p0, p1}, Lcom/swmansion/reanimated/NativeProxy$requestRender$guardedCallback$1;-><init>(Lcom/swmansion/reanimated/NativeProxy;Lcom/swmansion/reanimated/nativeProxy/AnimationFrameCallback;)V

    .line 7
    .line 8
    .line 9
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->assertOnUiThread()V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->mNodesManager:Lcom/swmansion/reanimated/NodesManager;

    .line 13
    .line 14
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    invoke-virtual {p0, v0}, Lcom/swmansion/reanimated/NodesManager;->postOnAnimation(Lcom/swmansion/reanimated/NodesManager$OnAnimationFrame;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public final setCppVersion(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/reanimated/NativeProxy;->cppVersion:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setGestureState(II)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->gestureHandlerStateManager:Lcom/swmansion/common/GestureHandlerStateManager;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-interface {p0, p1, p2}, Lcom/swmansion/common/GestureHandlerStateManager;->setGestureHandlerState(II)V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public final setMNodesManager(Lcom/swmansion/reanimated/NodesManager;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/reanimated/NativeProxy;->mNodesManager:Lcom/swmansion/reanimated/NodesManager;

    .line 2
    .line 3
    return-void
.end method

.method public final subscribeForKeyboardEvents(Lcom/swmansion/reanimated/keyboard/KeyboardWorkletWrapper;ZZ)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->keyboardAnimationManager:Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;->subscribeForKeyboardUpdates(Lcom/swmansion/reanimated/keyboard/KeyboardWorkletWrapper;ZZ)I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method public final synchronouslyUpdateUIProps([I[D)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/swmansion/reanimated/NativeProxy;->cssPlatformTransitionsManager:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 8
    .line 9
    invoke-virtual {v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->onPropsWrittenSynchronously()V

    .line 10
    .line 11
    .line 12
    sget-object v0, Lcom/swmansion/reanimated/nativeProxy/SynchronousPropsBufferParser;->INSTANCE:Lcom/swmansion/reanimated/nativeProxy/SynchronousPropsBufferParser;

    .line 13
    .line 14
    new-instance v1, Lzh;

    .line 15
    .line 16
    const/4 v2, 0x2

    .line 17
    invoke-direct {v1, p0, v2}, Lzh;-><init>(Ljava/lang/Object;B)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0, p1, p2, v1}, Lcom/swmansion/reanimated/nativeProxy/SynchronousPropsBufferParser;->parse([I[DLkotlin/jvm/functions/Function2;)V

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final unregisterSensor(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->reanimatedSensorContainer:Lcom/swmansion/reanimated/sensor/ReanimatedSensorContainer;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/reanimated/sensor/ReanimatedSensorContainer;->unregisterSensor(I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final unsubscribeFromKeyboardEvents(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy;->keyboardAnimationManager:Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;->unsubscribeFromKeyboardUpdates(I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
