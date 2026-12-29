.class public abstract Lcom/margelo/nitro/camera/HybridOrientationManagerSpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridOrientationManagerSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Ln81;

.field protected static final TAG:Ljava/lang/String; = "HybridOrientationManagerSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ln81;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridOrientationManagerSpec;->Companion:Ln81;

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

.method private final startOrientationUpdates_cxx(Lcom/margelo/nitro/camera/Func_void_CameraOrientation;)V
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/HybridOrientationManagerSpec;->startOrientationUpdates(Lkotlin/jvm/functions/Function1;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public createCxxPart()Lcom/margelo/nitro/camera/HybridOrientationManagerSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridOrientationManagerSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridOrientationManagerSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridOrientationManagerSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridOrientationManagerSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridOrientationManagerSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract getCurrentOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
.end method

.method public abstract getSource()Lcom/margelo/nitro/camera/OrientationSource;
.end method

.method public abstract startOrientationUpdates(Lkotlin/jvm/functions/Function1;)V
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation
.end method

.method public abstract stopOrientationUpdates()V
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject OrientationManager]"

    .line 2
    .line 3
    return-object p0
.end method
