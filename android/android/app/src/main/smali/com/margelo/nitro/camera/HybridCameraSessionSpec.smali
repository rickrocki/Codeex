.class public abstract Lcom/margelo/nitro/camera/HybridCameraSessionSpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridCameraSessionSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Lo61;

.field protected static final TAG:Ljava/lang/String; = "HybridCameraSessionSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lo61;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridCameraSessionSpec;->Companion:Lo61;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/core/HybridObject;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final addOnErrorListener_cxx(Lcom/margelo/nitro/camera/Func_void_std__exception_ptr;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/HybridCameraSessionSpec;->addOnErrorListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final addOnInterruptionEndedListener_cxx(Lcom/margelo/nitro/camera/Func_void;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/HybridCameraSessionSpec;->addOnInterruptionEndedListener(Lsy0;)Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final addOnInterruptionStartedListener_cxx(Lcom/margelo/nitro/camera/Func_void_InterruptionReason;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/HybridCameraSessionSpec;->addOnInterruptionStartedListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final addOnStartedListener_cxx(Lcom/margelo/nitro/camera/Func_void;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/HybridCameraSessionSpec;->addOnStartedListener(Lsy0;)Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final addOnStoppedListener_cxx(Lcom/margelo/nitro/camera/Func_void;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/HybridCameraSessionSpec;->addOnStoppedListener(Lsy0;)Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method


# virtual methods
.method public abstract addOnErrorListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Lcom/margelo/nitro/camera/ListenerSubscription;"
        }
    .end annotation
.end method

.method public abstract addOnInterruptionEndedListener(Lsy0;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")",
            "Lcom/margelo/nitro/camera/ListenerSubscription;"
        }
    .end annotation
.end method

.method public abstract addOnInterruptionStartedListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Lcom/margelo/nitro/camera/ListenerSubscription;"
        }
    .end annotation
.end method

.method public abstract addOnStartedListener(Lsy0;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")",
            "Lcom/margelo/nitro/camera/ListenerSubscription;"
        }
    .end annotation
.end method

.method public abstract addOnStoppedListener(Lsy0;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")",
            "Lcom/margelo/nitro/camera/ListenerSubscription;"
        }
    .end annotation
.end method

.method public abstract configure([Lcom/margelo/nitro/camera/CameraSessionConnection;Lcom/margelo/nitro/camera/CameraSessionConfiguration;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "([",
            "Lcom/margelo/nitro/camera/CameraSessionConnection;",
            "Lcom/margelo/nitro/camera/CameraSessionConfiguration;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "[",
            "Lcom/margelo/nitro/camera/HybridCameraControllerSpec;",
            ">;"
        }
    .end annotation
.end method

.method public createCxxPart()Lcom/margelo/nitro/camera/HybridCameraSessionSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridCameraSessionSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridCameraSessionSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridCameraSessionSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridCameraSessionSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridCameraSessionSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract isRunning()Z
.end method

.method public abstract start()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract stop()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject CameraSession]"

    .line 2
    .line 3
    return-object p0
.end method
