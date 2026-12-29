.class final Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;->encodeFrame(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;)V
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
    c = "com.facebook.react.devsupport.inspector.FrameTimingsObserver$encodeFrame$1"
    f = "FrameTimingsObserver.kt"
    l = {}
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $frameData:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

.field label:I

.field final synthetic this$0:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;


# direct methods
.method public constructor <init>(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;",
            "Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->this$0:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->$frameData:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 4
    .line 5
    const/4 p1, 0x2

    .line 6
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 1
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
    new-instance p1, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;

    .line 2
    .line 3
    iget-object v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->this$0:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->$frameData:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 6
    .line 7
    invoke-direct {p1, v0, p0, p2}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;-><init>(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;Lq60;)V

    .line 8
    .line 9
    .line 10
    return-object p1
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lp70;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->invoke(Lp70;Lq60;)Ljava/lang/Object;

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
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 12

    .line 1
    iget v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->label:I

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_1

    .line 5
    .line 6
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 7
    .line 8
    .line 9
    :try_start_0
    iget-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->this$0:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

    .line 10
    .line 11
    iget-object v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->$frameData:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 12
    .line 13
    invoke-virtual {v0}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getBitmap()Landroid/graphics/Bitmap;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-static {p1, v0}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;->access$encodeScreenshot(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;Landroid/graphics/Bitmap;)[B

    .line 18
    .line 19
    .line 20
    move-result-object v9

    .line 21
    iget-object v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->this$0:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

    .line 22
    .line 23
    iget-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->$frameData:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 24
    .line 25
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getFrameId()I

    .line 26
    .line 27
    .line 28
    move-result v3

    .line 29
    iget-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->$frameData:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 30
    .line 31
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getThreadId()I

    .line 32
    .line 33
    .line 34
    move-result v4

    .line 35
    iget-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->$frameData:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 36
    .line 37
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getBeginTimestamp()J

    .line 38
    .line 39
    .line 40
    move-result-wide v5

    .line 41
    iget-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->$frameData:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 42
    .line 43
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getEndTimestamp()J

    .line 44
    .line 45
    .line 46
    move-result-wide v7

    .line 47
    iget-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->$frameData:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 48
    .line 49
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getVsyncIntervalNanos()J

    .line 50
    .line 51
    .line 52
    move-result-wide v10

    .line 53
    invoke-static/range {v2 .. v11}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;->access$emitFrameEvent(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;IIJJ[BJ)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 54
    .line 55
    .line 56
    iget-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->$frameData:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 57
    .line 58
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getBitmap()Landroid/graphics/Bitmap;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->recycle()V

    .line 63
    .line 64
    .line 65
    iget-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->this$0:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

    .line 66
    .line 67
    invoke-static {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;->access$getEncodingInProgress$p(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;)Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 68
    .line 69
    .line 70
    move-result-object p1

    .line 71
    const/4 v0, 0x0

    .line 72
    invoke-virtual {p1, v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 73
    .line 74
    .line 75
    iget-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->this$0:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

    .line 76
    .line 77
    invoke-static {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;->access$getLastFrameBuffer$p(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;)Ljava/util/concurrent/atomic/AtomicReference;

    .line 78
    .line 79
    .line 80
    move-result-object p1

    .line 81
    invoke-virtual {p1, v1}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object p1

    .line 85
    check-cast p1, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 86
    .line 87
    if-eqz p1, :cond_0

    .line 88
    .line 89
    :try_start_1
    iget-object v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->this$0:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

    .line 90
    .line 91
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getBitmap()Landroid/graphics/Bitmap;

    .line 92
    .line 93
    .line 94
    move-result-object v1

    .line 95
    invoke-static {v0, v1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;->access$encodeScreenshot(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;Landroid/graphics/Bitmap;)[B

    .line 96
    .line 97
    .line 98
    move-result-object v9

    .line 99
    iget-object v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->this$0:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;

    .line 100
    .line 101
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getFrameId()I

    .line 102
    .line 103
    .line 104
    move-result v3

    .line 105
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getThreadId()I

    .line 106
    .line 107
    .line 108
    move-result v4

    .line 109
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getBeginTimestamp()J

    .line 110
    .line 111
    .line 112
    move-result-wide v5

    .line 113
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getEndTimestamp()J

    .line 114
    .line 115
    .line 116
    move-result-wide v7

    .line 117
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getVsyncIntervalNanos()J

    .line 118
    .line 119
    .line 120
    move-result-wide v10

    .line 121
    invoke-static/range {v2 .. v11}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;->access$emitFrameEvent(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;IIJJ[BJ)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 122
    .line 123
    .line 124
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getBitmap()Landroid/graphics/Bitmap;

    .line 125
    .line 126
    .line 127
    move-result-object p0

    .line 128
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->recycle()V

    .line 129
    .line 130
    .line 131
    goto :goto_0

    .line 132
    :catchall_0
    move-exception v0

    .line 133
    move-object p0, v0

    .line 134
    invoke-virtual {p1}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getBitmap()Landroid/graphics/Bitmap;

    .line 135
    .line 136
    .line 137
    move-result-object p1

    .line 138
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->recycle()V

    .line 139
    .line 140
    .line 141
    throw p0

    .line 142
    :cond_0
    :goto_0
    sget-object p0, Ln13;->a:Ln13;

    .line 143
    .line 144
    return-object p0

    .line 145
    :catchall_1
    move-exception v0

    .line 146
    move-object p1, v0

    .line 147
    iget-object p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$encodeFrame$1;->$frameData:Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 148
    .line 149
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->getBitmap()Landroid/graphics/Bitmap;

    .line 150
    .line 151
    .line 152
    move-result-object p0

    .line 153
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->recycle()V

    .line 154
    .line 155
    .line 156
    throw p1

    .line 157
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 158
    .line 159
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 160
    .line 161
    .line 162
    return-object v1
.end method
