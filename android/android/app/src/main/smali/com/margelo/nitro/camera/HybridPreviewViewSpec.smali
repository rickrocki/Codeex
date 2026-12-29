.class public abstract Lcom/margelo/nitro/camera/HybridPreviewViewSpec;
.super Lt91;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridPreviewViewSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Le91;

.field protected static final TAG:Ljava/lang/String; = "HybridPreviewViewSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Le91;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridPreviewViewSpec;->Companion:Le91;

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

.method private final getOnPreviewStarted_cxx()Lcom/margelo/nitro/camera/Func_void;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridPreviewViewSpec;->getOnPreviewStarted()Lsy0;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    new-instance v0, Lcom/margelo/nitro/camera/Func_void_java;

    .line 8
    .line 9
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/Func_void_java;-><init>(Lsy0;)V

    .line 10
    .line 11
    .line 12
    return-object v0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return-object p0
.end method

.method private final getOnPreviewStopped_cxx()Lcom/margelo/nitro/camera/Func_void;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridPreviewViewSpec;->getOnPreviewStopped()Lsy0;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    new-instance v0, Lcom/margelo/nitro/camera/Func_void_java;

    .line 8
    .line 9
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/Func_void_java;-><init>(Lsy0;)V

    .line 10
    .line 11
    .line 12
    return-object v0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return-object p0
.end method

.method private final setOnPreviewStarted_cxx(Lcom/margelo/nitro/camera/Func_void;)V
    .locals 0

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    :cond_0
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/HybridPreviewViewSpec;->setOnPreviewStarted(Lsy0;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private final setOnPreviewStopped_cxx(Lcom/margelo/nitro/camera/Func_void;)V
    .locals 0

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    :cond_0
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/HybridPreviewViewSpec;->setOnPreviewStopped(Lsy0;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public abstract convertCameraPointToViewPoint(Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;
.end method

.method public abstract convertScannedObjectCoordinatesToViewCoordinates(Lcom/margelo/nitro/camera/HybridScannedObjectSpec;)Lcom/margelo/nitro/camera/HybridScannedObjectSpec;
.end method

.method public abstract convertViewPointToCameraPoint(Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;
.end method

.method public createCxxPart()Lcom/margelo/nitro/camera/HybridPreviewViewSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridPreviewViewSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridPreviewViewSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridPreviewViewSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridPreviewViewSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridPreviewViewSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract createMeteringPoint(DDLjava/lang/Double;)Lcom/margelo/nitro/camera/HybridMeteringPointSpec;
.end method

.method public abstract getGestureControllers()[Lcom/margelo/nitro/camera/HybridGestureControllerSpec;
.end method

.method public abstract getImplementationMode()Lcom/margelo/nitro/camera/PreviewImplementationMode;
.end method

.method public abstract getOnPreviewStarted()Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lsy0;"
        }
    .end annotation
.end method

.method public abstract getOnPreviewStopped()Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lsy0;"
        }
    .end annotation
.end method

.method public abstract getPreviewOutput()Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;
.end method

.method public abstract getResizeMode()Lcom/margelo/nitro/camera/PreviewResizeMode;
.end method

.method public abstract setGestureControllers([Lcom/margelo/nitro/camera/HybridGestureControllerSpec;)V
.end method

.method public abstract setImplementationMode(Lcom/margelo/nitro/camera/PreviewImplementationMode;)V
.end method

.method public abstract setOnPreviewStarted(Lsy0;)V
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")V"
        }
    .end annotation
.end method

.method public abstract setOnPreviewStopped(Lsy0;)V
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")V"
        }
    .end annotation
.end method

.method public abstract setPreviewOutput(Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;)V
.end method

.method public abstract setResizeMode(Lcom/margelo/nitro/camera/PreviewResizeMode;)V
.end method

.method public abstract takeSnapshot()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject PreviewView]"

    .line 2
    .line 3
    return-object p0
.end method
