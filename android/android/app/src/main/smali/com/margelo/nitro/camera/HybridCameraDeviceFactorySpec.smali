.class public abstract Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Lx51;

.field protected static final TAG:Ljava/lang/String; = "HybridCameraDeviceFactorySpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lx51;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec;->Companion:Lx51;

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

.method private final addOnCameraDevicesChangedListener_cxx(Lcom/margelo/nitro/camera/Func_void_std__vector_std__shared_ptr_HybridCameraDeviceSpec__;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec;->addOnCameraDevicesChangedListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method


# virtual methods
.method public abstract addOnCameraDevicesChangedListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Lcom/margelo/nitro/camera/ListenerSubscription;"
        }
    .end annotation
.end method

.method public createCxxPart()Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract getCameraDevices()[Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
.end method

.method public abstract getCameraForId(Ljava/lang/String;)Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
.end method

.method public abstract getDefaultCamera(Lcom/margelo/nitro/camera/TargetCameraPosition;)Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
.end method

.method public abstract getSupportedExtensions(Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "[",
            "Lcom/margelo/nitro/camera/HybridCameraExtensionSpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract getSupportedMultiCamDeviceCombinations()[[Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
.end method

.method public abstract getUserPreferredCamera()Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
.end method

.method public abstract setUserPreferredCamera(Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;)V
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject CameraDeviceFactory]"

    .line 2
    .line 3
    return-object p0
.end method
