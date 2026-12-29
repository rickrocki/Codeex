.class public abstract Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec;
.super Lcom/margelo/nitro/camera/HybridCameraOutputSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Lc61;

.field protected static final TAG:Ljava/lang/String; = "HybridCameraFrameOutputSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lc61;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec;->Companion:Lc61;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraOutputSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final setOnFrameCallback_cxx(Lcom/margelo/nitro/camera/Func_bool_std__shared_ptr_HybridFrameSpec_;)V
    .locals 0

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    :cond_0
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec;->setOnFrameCallback(Lkotlin/jvm/functions/Function1;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private final setOnFrameDroppedCallback_cxx(Lcom/margelo/nitro/camera/Func_void_FrameDroppedReason;)V
    .locals 0

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    :cond_0
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec;->setOnFrameDroppedCallback(Lkotlin/jvm/functions/Function1;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public createCxxPart()Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/camera/HybridCameraOutputSpec$CxxPart;
    .locals 0

    .line 8
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract getThread()Lcom/margelo/nitro/camera/HybridNativeThreadSpec;
.end method

.method public abstract setOnFrameCallback(Lkotlin/jvm/functions/Function1;)V
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation
.end method

.method public abstract setOnFrameDroppedCallback(Lkotlin/jvm/functions/Function1;)V
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject CameraFrameOutput]"

    .line 2
    .line 3
    return-object p0
.end method
