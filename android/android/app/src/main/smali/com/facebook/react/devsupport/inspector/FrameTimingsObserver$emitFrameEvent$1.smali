.class final Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;->emitFrameEvent(IIJJ[BJ)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lht2;",
        "Lkotlin/jvm/functions/Function2;"
    }
.end annotation

.annotation runtime Lua0;
    c = "com.facebook.react.devsupport.inspector.FrameTimingsObserver$emitFrameEvent$1"
    f = "FrameTimingsObserver.kt"
    l = {}
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $beginTimestamp:J

.field final synthetic $endTimestamp:J

.field final synthetic $frameId:I

.field final synthetic $screenshot:[B

.field final synthetic $threadId:I

.field final synthetic $vsyncIntervalNanos:J

.field label:I

.field final synthetic this$0:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;


# direct methods
.method public constructor <init>(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;IIJJ[BJLq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;",
            "IIJJ[BJ",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->this$0:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

    .line 2
    .line 3
    iput p2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$frameId:I

    .line 4
    .line 5
    iput p3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$threadId:I

    .line 6
    .line 7
    iput-wide p4, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$beginTimestamp:J

    .line 8
    .line 9
    iput-wide p6, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$endTimestamp:J

    .line 10
    .line 11
    iput-object p8, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$screenshot:[B

    .line 12
    .line 13
    iput-wide p9, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$vsyncIntervalNanos:J

    .line 14
    .line 15
    const/4 p1, 0x2

    .line 16
    invoke-direct {p0, p1, p11}, Lht2;-><init>(ILq60;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 12
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Object;",
            "Lq60;",
            ")",
            "Lq60;"
        }
    .end annotation

    .line 1
    new-instance v0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->this$0:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

    .line 4
    .line 5
    iget v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$frameId:I

    .line 6
    .line 7
    iget v3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$threadId:I

    .line 8
    .line 9
    iget-wide v4, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$beginTimestamp:J

    .line 10
    .line 11
    iget-wide v6, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$endTimestamp:J

    .line 12
    .line 13
    iget-object v8, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$screenshot:[B

    .line 14
    .line 15
    iget-wide v9, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$vsyncIntervalNanos:J

    .line 16
    .line 17
    move-object v11, p2

    .line 18
    invoke-direct/range {v0 .. v11}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;-><init>(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;IIJJ[BJLq60;)V

    .line 19
    .line 20
    .line 21
    return-object v0
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lp70;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->invoke(Lp70;Lq60;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public final invoke(Lp70;Lq60;)Ljava/lang/Object;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp70;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 10

    .line 1
    iget v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->label:I

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    iget-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->this$0:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

    .line 9
    .line 10
    invoke-static {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;->access$getOnFrameTimingSequence$p(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;)Lkotlin/jvm/functions/Function1;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    new-instance v0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;

    .line 15
    .line 16
    iget v1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$frameId:I

    .line 17
    .line 18
    iget v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$threadId:I

    .line 19
    .line 20
    iget-wide v3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$beginTimestamp:J

    .line 21
    .line 22
    iget-wide v5, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$endTimestamp:J

    .line 23
    .line 24
    iget-object v7, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$screenshot:[B

    .line 25
    .line 26
    iget-wide v8, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$emitFrameEvent$1;->$vsyncIntervalNanos:J

    .line 27
    .line 28
    invoke-direct/range {v0 .. v9}, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;-><init>(IIJJ[BJ)V

    .line 29
    .line 30
    .line 31
    invoke-interface {p1, v0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    sget-object p0, Ln13;->a:Ln13;

    .line 35
    .line 36
    return-object p0

    .line 37
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 38
    .line 39
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    const/4 p0, 0x0

    .line 43
    return-object p0
.end method
