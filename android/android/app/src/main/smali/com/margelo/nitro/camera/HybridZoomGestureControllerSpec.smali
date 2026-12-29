.class public abstract Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec;
.super Lcom/margelo/nitro/camera/HybridGestureControllerSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Lw91;

.field protected static final TAG:Ljava/lang/String; = "HybridZoomGestureControllerSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lw91;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec;->Companion:Lw91;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridGestureControllerSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final addOnZoomChangedListener_cxx(Lcom/margelo/nitro/camera/Func_void_double;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec;->addOnZoomChangedListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method


# virtual methods
.method public abstract addOnZoomChangedListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Lcom/margelo/nitro/camera/ListenerSubscription;"
        }
    .end annotation
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/camera/HybridGestureControllerSpec$CxxPart;
    .locals 0

    .line 8
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public createCxxPart()Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject ZoomGestureController]"

    .line 2
    .line 3
    return-object p0
.end method
