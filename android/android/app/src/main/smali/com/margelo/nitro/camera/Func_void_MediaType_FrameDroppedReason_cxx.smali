.class public final Lcom/margelo/nitro/camera/Func_void_MediaType_FrameDroppedReason_cxx;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/margelo/nitro/camera/Func_void_MediaType_FrameDroppedReason;


# instance fields
.field private final mHybridData:Lcom/facebook/jni/HybridData;


# direct methods
.method private constructor <init>(Lcom/facebook/jni/HybridData;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/margelo/nitro/camera/Func_void_MediaType_FrameDroppedReason_cxx;->mHybridData:Lcom/facebook/jni/HybridData;

    .line 5
    .line 6
    return-void
.end method

.method private final native invoke_cxx(Lcom/margelo/nitro/camera/MediaType;Lcom/margelo/nitro/camera/FrameDroppedReason;)V
.end method


# virtual methods
.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lcom/margelo/nitro/camera/MediaType;

    .line 2
    .line 3
    check-cast p2, Lcom/margelo/nitro/camera/FrameDroppedReason;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lcom/margelo/nitro/camera/Func_void_MediaType_FrameDroppedReason_cxx;->invoke(Lcom/margelo/nitro/camera/MediaType;Lcom/margelo/nitro/camera/FrameDroppedReason;)V

    .line 6
    .line 7
    .line 8
    sget-object p0, Ln13;->a:Ln13;

    .line 9
    .line 10
    return-object p0
.end method

.method public invoke(Lcom/margelo/nitro/camera/MediaType;Lcom/margelo/nitro/camera/FrameDroppedReason;)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    invoke-direct {p0, p1, p2}, Lcom/margelo/nitro/camera/Func_void_MediaType_FrameDroppedReason_cxx;->invoke_cxx(Lcom/margelo/nitro/camera/MediaType;Lcom/margelo/nitro/camera/FrameDroppedReason;)V

    return-void
.end method
