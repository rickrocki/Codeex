.class public Lcom/margelo/nitro/camera/HybridTapToFocusGestureControllerSpec$CxxPart;
.super Lcom/margelo/nitro/camera/HybridGestureControllerSpec$CxxPart;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/margelo/nitro/camera/HybridTapToFocusGestureControllerSpec;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0xc
    name = "CxxPart"
.end annotation


# direct methods
.method public constructor <init>(Lcom/margelo/nitro/camera/HybridTapToFocusGestureControllerSpec;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/HybridGestureControllerSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridGestureControllerSpec;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public native initHybrid()Lcom/facebook/jni/HybridData;
    .annotation build Ldalvik/annotation/optimization/FastNative;
    .end annotation
.end method
