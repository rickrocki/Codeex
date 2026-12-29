.class public final Lcom/margelo/nitro/camera/Func_void_MediaType_FrameDroppedReason_java;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/margelo/nitro/camera/Func_void_MediaType_FrameDroppedReason;


# instance fields
.field private final function:Lkotlin/jvm/functions/Function2;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function2;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lkotlin/jvm/functions/Function2;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function2;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/margelo/nitro/camera/Func_void_MediaType_FrameDroppedReason_java;->function:Lkotlin/jvm/functions/Function2;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/MediaType;

    check-cast p2, Lcom/margelo/nitro/camera/FrameDroppedReason;

    invoke-virtual {p0, p1, p2}, Lcom/margelo/nitro/camera/Func_void_MediaType_FrameDroppedReason_java;->invoke(Lcom/margelo/nitro/camera/MediaType;Lcom/margelo/nitro/camera/FrameDroppedReason;)V

    sget-object p0, Ln13;->a:Ln13;

    return-object p0
.end method

.method public invoke(Lcom/margelo/nitro/camera/MediaType;Lcom/margelo/nitro/camera/FrameDroppedReason;)V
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
    iget-object p0, p0, Lcom/margelo/nitro/camera/Func_void_MediaType_FrameDroppedReason_java;->function:Lkotlin/jvm/functions/Function2;

    .line 8
    .line 9
    invoke-interface {p0, p1, p2}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    return-void
.end method
