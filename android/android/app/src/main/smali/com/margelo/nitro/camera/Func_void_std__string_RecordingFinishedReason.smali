.class public interface abstract Lcom/margelo/nitro/camera/Func_void_std__string_RecordingFinishedReason;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Lkotlin/jvm/functions/Function2;"
    }
.end annotation


# virtual methods
.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Ljava/lang/String;

    .line 2
    .line 3
    check-cast p2, Lcom/margelo/nitro/camera/RecordingFinishedReason;

    .line 4
    .line 5
    invoke-interface {p0, p1, p2}, Lcom/margelo/nitro/camera/Func_void_std__string_RecordingFinishedReason;->invoke(Ljava/lang/String;Lcom/margelo/nitro/camera/RecordingFinishedReason;)V

    .line 6
    .line 7
    .line 8
    sget-object p0, Ln13;->a:Ln13;

    .line 9
    .line 10
    return-object p0
.end method

.method public abstract invoke(Ljava/lang/String;Lcom/margelo/nitro/camera/RecordingFinishedReason;)V
.end method
