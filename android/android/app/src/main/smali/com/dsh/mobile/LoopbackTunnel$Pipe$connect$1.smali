.class public final Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;
.super Lf93;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/LoopbackTunnel$Pipe;->connect(I)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $index:I

.field final synthetic $myAttempt:I

.field final synthetic this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

.field final synthetic this$1:Lcom/dsh/mobile/LoopbackTunnel;


# direct methods
.method public constructor <init>(ILcom/dsh/mobile/LoopbackTunnel$Pipe;Lcom/dsh/mobile/LoopbackTunnel;I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->$myAttempt:I

    .line 2
    .line 3
    iput-object p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$1:Lcom/dsh/mobile/LoopbackTunnel;

    .line 6
    .line 7
    iput p4, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->$index:I

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public onClosed(Ld93;ILjava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->$myAttempt:I

    .line 8
    .line 9
    iget-object p3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 10
    .line 11
    invoke-static {p3}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$getAttempt$p(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)I

    .line 12
    .line 13
    .line 14
    move-result p3

    .line 15
    if-ne p1, p3, :cond_0

    .line 16
    .line 17
    iget-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 18
    .line 19
    iget p3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->$index:I

    .line 20
    .line 21
    const-string v0, "closed "

    .line 22
    .line 23
    invoke-static {p2, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p2

    .line 27
    invoke-static {p1, p3, p2}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$fallBackToNext(Lcom/dsh/mobile/LoopbackTunnel$Pipe;ILjava/lang/String;)Z

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    if-eqz p1, :cond_1

    .line 32
    .line 33
    :cond_0
    return-void

    .line 34
    :cond_1
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 35
    .line 36
    invoke-static {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$tunnelGone(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)V

    .line 37
    .line 38
    .line 39
    return-void
.end method

.method public onClosing(Ld93;ILjava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    check-cast p1, Ltb2;

    .line 9
    .line 10
    const/16 p2, 0x3e8

    .line 11
    .line 12
    invoke-virtual {p1, p2, p0}, Ltb2;->b(ILjava/lang/String;)Z

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public onFailure(Ld93;Ljava/lang/Throwable;Lqe2;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->$myAttempt:I

    .line 8
    .line 9
    iget-object p3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 10
    .line 11
    invoke-static {p3}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$getAttempt$p(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)I

    .line 12
    .line 13
    .line 14
    move-result p3

    .line 15
    if-ne p1, p3, :cond_2

    .line 16
    .line 17
    iget-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 18
    .line 19
    invoke-static {p1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$getWebSocket$p(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)Ld93;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    if-nez p1, :cond_0

    .line 24
    .line 25
    iget-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 26
    .line 27
    invoke-static {p1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$getClosed$p(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    invoke-virtual {p1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 32
    .line 33
    .line 34
    move-result p1

    .line 35
    if-nez p1, :cond_0

    .line 36
    .line 37
    iget-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$1:Lcom/dsh/mobile/LoopbackTunnel;

    .line 38
    .line 39
    invoke-static {p1}, Lcom/dsh/mobile/LoopbackTunnel;->access$getTag$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p1

    .line 43
    iget-object p3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 44
    .line 45
    invoke-virtual {p3}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->getTarget()Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 46
    .line 47
    .line 48
    move-result-object p3

    .line 49
    invoke-virtual {p3}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getUrls()Ljava/util/List;

    .line 50
    .line 51
    .line 52
    move-result-object p3

    .line 53
    iget v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->$index:I

    .line 54
    .line 55
    invoke-interface {p3, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object p3

    .line 59
    invoke-virtual {p2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object p2

    .line 63
    new-instance v0, Ljava/lang/StringBuilder;

    .line 64
    .line 65
    const-string v1, "\u8fde\u63a5 "

    .line 66
    .line 67
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {v0, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    const-string p3, " \u5931\u8d25\uff1a"

    .line 74
    .line 75
    invoke-virtual {v0, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 79
    .line 80
    .line 81
    const-string p2, "\uff0c\u5c1d\u8bd5\u4e0b\u4e00\u4e2a\u5019\u9009"

    .line 82
    .line 83
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 84
    .line 85
    .line 86
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object p2

    .line 90
    invoke-static {p1, p2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 91
    .line 92
    .line 93
    iget-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 94
    .line 95
    iget p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->$index:I

    .line 96
    .line 97
    add-int/lit8 p0, p0, 0x1

    .line 98
    .line 99
    invoke-static {p1, p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$connect(Lcom/dsh/mobile/LoopbackTunnel$Pipe;I)V

    .line 100
    .line 101
    .line 102
    return-void

    .line 103
    :cond_0
    iget-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 104
    .line 105
    iget p3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->$index:I

    .line 106
    .line 107
    invoke-virtual {p2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v0

    .line 111
    if-nez v0, :cond_1

    .line 112
    .line 113
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 114
    .line 115
    .line 116
    move-result-object v0

    .line 117
    invoke-virtual {v0}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object v0

    .line 121
    :cond_1
    invoke-static {p1, p3, v0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$fallBackToNext(Lcom/dsh/mobile/LoopbackTunnel$Pipe;ILjava/lang/String;)Z

    .line 122
    .line 123
    .line 124
    move-result p1

    .line 125
    if-eqz p1, :cond_3

    .line 126
    .line 127
    :cond_2
    return-void

    .line 128
    :cond_3
    iget-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$1:Lcom/dsh/mobile/LoopbackTunnel;

    .line 129
    .line 130
    invoke-static {p1}, Lcom/dsh/mobile/LoopbackTunnel;->access$getTag$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object p1

    .line 134
    invoke-virtual {p2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 135
    .line 136
    .line 137
    move-result-object p2

    .line 138
    new-instance p3, Ljava/lang/StringBuilder;

    .line 139
    .line 140
    const-string v0, "\u7ba1\u9053\u65ad\u5f00\uff1a"

    .line 141
    .line 142
    invoke-direct {p3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 143
    .line 144
    .line 145
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 146
    .line 147
    .line 148
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 149
    .line 150
    .line 151
    move-result-object p2

    .line 152
    invoke-static {p1, p2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 153
    .line 154
    .line 155
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 156
    .line 157
    invoke-static {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$tunnelGone(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)V

    .line 158
    .line 159
    .line 160
    return-void
.end method

.method public onMessage(Ld93;Lfm;)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    invoke-virtual {p2}, Lfm;->j()[B

    move-result-object p1

    sget-object p2, Lcom/dsh/mobile/LoopbackTunnel$Egress;->TUNNEL:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$writeOut(Lcom/dsh/mobile/LoopbackTunnel$Pipe;[BLcom/dsh/mobile/LoopbackTunnel$Egress;)V

    return-void
.end method

.method public onMessage(Ld93;Ljava/lang/String;)V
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
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 8
    .line 9
    sget-object p1, Lr00;->a:Ljava/nio/charset/Charset;

    .line 10
    .line 11
    invoke-virtual {p2, p1}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    sget-object p2, Lcom/dsh/mobile/LoopbackTunnel$Egress;->TUNNEL:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 19
    .line 20
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$writeOut(Lcom/dsh/mobile/LoopbackTunnel$Pipe;[BLcom/dsh/mobile/LoopbackTunnel$Egress;)V

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public onOpen(Ld93;Lqe2;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->$myAttempt:I

    .line 8
    .line 9
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 10
    .line 11
    invoke-static {v0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$getAttempt$p(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    const/16 v1, 0x3e8

    .line 16
    .line 17
    const/4 v2, 0x0

    .line 18
    if-eq p2, v0, :cond_0

    .line 19
    .line 20
    check-cast p1, Ltb2;

    .line 21
    .line 22
    invoke-virtual {p1, v1, v2}, Ltb2;->b(ILjava/lang/String;)Z

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :cond_0
    iget-object p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 27
    .line 28
    invoke-static {p2}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$getClosed$p(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 29
    .line 30
    .line 31
    move-result-object p2

    .line 32
    invoke-virtual {p2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 33
    .line 34
    .line 35
    move-result p2

    .line 36
    if-eqz p2, :cond_1

    .line 37
    .line 38
    check-cast p1, Ltb2;

    .line 39
    .line 40
    invoke-virtual {p1, v1, v2}, Ltb2;->b(ILjava/lang/String;)Z

    .line 41
    .line 42
    .line 43
    return-void

    .line 44
    :cond_1
    iget-object p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 45
    .line 46
    invoke-static {p2, p1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$setWebSocket$p(Lcom/dsh/mobile/LoopbackTunnel$Pipe;Ld93;)V

    .line 47
    .line 48
    .line 49
    iget-object p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 50
    .line 51
    sget-object v0, Lcom/dsh/mobile/LoopbackTunnel$Egress;->TUNNEL:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 52
    .line 53
    invoke-static {p2, v0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$claim(Lcom/dsh/mobile/LoopbackTunnel$Pipe;Lcom/dsh/mobile/LoopbackTunnel$Egress;)Z

    .line 54
    .line 55
    .line 56
    move-result p2

    .line 57
    if-nez p2, :cond_2

    .line 58
    .line 59
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 60
    .line 61
    invoke-static {p0, v2}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->access$setWebSocket$p(Lcom/dsh/mobile/LoopbackTunnel$Pipe;Ld93;)V

    .line 62
    .line 63
    .line 64
    check-cast p1, Ltb2;

    .line 65
    .line 66
    invoke-virtual {p1, v1, v2}, Ltb2;->b(ILjava/lang/String;)Z

    .line 67
    .line 68
    .line 69
    return-void

    .line 70
    :cond_2
    iget-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$1:Lcom/dsh/mobile/LoopbackTunnel;

    .line 71
    .line 72
    invoke-static {p1}, Lcom/dsh/mobile/LoopbackTunnel;->access$getTag$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    iget-object p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 77
    .line 78
    invoke-virtual {p2}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->getTarget()Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 79
    .line 80
    .line 81
    move-result-object p2

    .line 82
    invoke-virtual {p2}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getPort()I

    .line 83
    .line 84
    .line 85
    move-result p2

    .line 86
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->this$0:Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 87
    .line 88
    invoke-virtual {v0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->getTarget()Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 89
    .line 90
    .line 91
    move-result-object v0

    .line 92
    invoke-virtual {v0}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getUrls()Ljava/util/List;

    .line 93
    .line 94
    .line 95
    move-result-object v0

    .line 96
    iget p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;->$index:I

    .line 97
    .line 98
    invoke-interface {v0, p0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    new-instance v0, Ljava/lang/StringBuilder;

    .line 103
    .line 104
    const-string v1, "\u7aef\u53e3 "

    .line 105
    .line 106
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 110
    .line 111
    .line 112
    const-string p2, " \u7684\u7ba1\u9053\u5df2\u63a5\u901a \u2192 "

    .line 113
    .line 114
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 118
    .line 119
    .line 120
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object p0

    .line 124
    invoke-static {p1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 125
    .line 126
    .line 127
    return-void
.end method
