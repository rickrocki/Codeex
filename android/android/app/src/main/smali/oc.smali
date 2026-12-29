.class public final synthetic Loc;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Z

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;ZB)V
    .locals 0

    .line 12
    iput-byte p3, p0, Loc;->W:B

    iput-object p1, p0, Loc;->Y:Ljava/lang/Object;

    iput-boolean p2, p0, Loc;->X:Z

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(ZLcom/facebook/react/devsupport/DebugOverlayController;)V
    .locals 1

    .line 1
    const/4 v0, 0x3

    .line 2
    iput-byte v0, p0, Loc;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-boolean p1, p0, Loc;->X:Z

    .line 8
    .line 9
    iput-object p2, p0, Loc;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 6

    .line 1
    iget-byte v0, p0, Loc;->W:B

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/4 v2, 0x2

    .line 5
    iget-boolean v3, p0, Loc;->X:Z

    .line 6
    .line 7
    iget-object p0, p0, Loc;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Lcom/swmansion/reanimated/keyboard/WindowsInsetsManager;

    .line 13
    .line 14
    invoke-static {p0, v3}, Lcom/swmansion/reanimated/keyboard/WindowsInsetsManager;->b(Lcom/swmansion/reanimated/keyboard/WindowsInsetsManager;Z)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :pswitch_0
    check-cast p0, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 19
    .line 20
    invoke-static {p0, v3}, Lcom/dsh/mobile/TaskKeepAliveService;->v(Lcom/dsh/mobile/TaskKeepAliveService;Z)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :pswitch_1
    check-cast p0, Lcom/dsh/mobile/SystemBackModule;

    .line 25
    .line 26
    invoke-static {p0, v3}, Lcom/dsh/mobile/SystemBackModule;->c(Lcom/dsh/mobile/SystemBackModule;Z)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :pswitch_2
    check-cast p0, Landroid/app/Activity;

    .line 31
    .line 32
    invoke-static {p0, v3}, Lcom/facebook/react/modules/statusbar/StatusBarModule;->b(Landroid/app/Activity;Z)V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :pswitch_3
    check-cast p0, Lcom/facebook/react/modules/core/JavaTimerManager;

    .line 37
    .line 38
    invoke-static {p0, v3}, Lcom/facebook/react/modules/core/JavaTimerManager;->a(Lcom/facebook/react/modules/core/JavaTimerManager;Z)V

    .line 39
    .line 40
    .line 41
    return-void

    .line 42
    :pswitch_4
    check-cast p0, Lcom/dsh/mobile/FrameTraceModule;

    .line 43
    .line 44
    invoke-static {p0, v3}, Lcom/dsh/mobile/FrameTraceModule;->e(Lcom/dsh/mobile/FrameTraceModule;Z)V

    .line 45
    .line 46
    .line 47
    return-void

    .line 48
    :pswitch_5
    check-cast p0, Lcom/facebook/react/devsupport/DebugOverlayController;

    .line 49
    .line 50
    invoke-static {v3, p0}, Lcom/facebook/react/devsupport/DebugOverlayController;->a(ZLcom/facebook/react/devsupport/DebugOverlayController;)V

    .line 51
    .line 52
    .line 53
    return-void

    .line 54
    :pswitch_6
    check-cast p0, Leo2;

    .line 55
    .line 56
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 57
    .line 58
    check-cast p0, Lqc;

    .line 59
    .line 60
    iput-boolean v3, p0, Lqc;->p:Z

    .line 61
    .line 62
    iget v0, p0, Lqc;->A:I

    .line 63
    .line 64
    if-ne v0, v2, :cond_0

    .line 65
    .line 66
    invoke-virtual {p0}, Lqc;->d()V

    .line 67
    .line 68
    .line 69
    :cond_0
    return-void

    .line 70
    :pswitch_7
    check-cast p0, Ltl0;

    .line 71
    .line 72
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 73
    .line 74
    check-cast p0, Ldc2;

    .line 75
    .line 76
    iget-boolean v0, p0, Ldc2;->c0:Z

    .line 77
    .line 78
    if-eq v0, v3, :cond_1

    .line 79
    .line 80
    iput-boolean v3, p0, Ldc2;->c0:Z

    .line 81
    .line 82
    invoke-virtual {p0, v1}, Ldc2;->Q(Z)V

    .line 83
    .line 84
    .line 85
    goto :goto_0

    .line 86
    :cond_1
    new-instance p0, Ljava/lang/StringBuilder;

    .line 87
    .line 88
    const-string v0, "Audio source silenced transitions to the same state "

    .line 89
    .line 90
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 91
    .line 92
    .line 93
    invoke-virtual {p0, v3}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    const-string v0, "Recorder"

    .line 101
    .line 102
    invoke-static {v0, p0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    :goto_0
    return-void

    .line 106
    :pswitch_8
    check-cast p0, Lqc;

    .line 107
    .line 108
    iget v0, p0, Lqc;->A:I

    .line 109
    .line 110
    invoke-static {v0}, Lc70;->w(I)I

    .line 111
    .line 112
    .line 113
    move-result v0

    .line 114
    const-string v4, "AudioSource is released"

    .line 115
    .line 116
    if-eqz v0, :cond_2

    .line 117
    .line 118
    if-ne v0, v2, :cond_5

    .line 119
    .line 120
    invoke-static {v4}, Lkk;->l(Ljava/lang/Object;)V

    .line 121
    .line 122
    .line 123
    goto :goto_1

    .line 124
    :cond_2
    iget-object v0, p0, Lqc;->b:Ljava/util/concurrent/atomic/AtomicReference;

    .line 125
    .line 126
    const/4 v5, 0x0

    .line 127
    invoke-virtual {v0, v5}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 128
    .line 129
    .line 130
    iget-object v0, p0, Lqc;->c:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 131
    .line 132
    const/4 v5, 0x0

    .line 133
    invoke-virtual {v0, v5}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 134
    .line 135
    .line 136
    invoke-virtual {p0, v2}, Lqc;->k(I)V

    .line 137
    .line 138
    .line 139
    iget v0, p0, Lqc;->A:I

    .line 140
    .line 141
    invoke-static {v0}, Lc70;->w(I)I

    .line 142
    .line 143
    .line 144
    move-result v0

    .line 145
    if-eqz v0, :cond_3

    .line 146
    .line 147
    if-eq v0, v1, :cond_3

    .line 148
    .line 149
    if-ne v0, v2, :cond_4

    .line 150
    .line 151
    invoke-static {v4}, Lkk;->l(Ljava/lang/Object;)V

    .line 152
    .line 153
    .line 154
    goto :goto_1

    .line 155
    :cond_3
    iget-boolean v0, p0, Lqc;->q:Z

    .line 156
    .line 157
    if-eq v0, v3, :cond_4

    .line 158
    .line 159
    iput-boolean v3, p0, Lqc;->q:Z

    .line 160
    .line 161
    iget v0, p0, Lqc;->A:I

    .line 162
    .line 163
    if-ne v0, v2, :cond_4

    .line 164
    .line 165
    invoke-virtual {p0}, Lqc;->d()V

    .line 166
    .line 167
    .line 168
    :cond_4
    invoke-virtual {p0}, Lqc;->m()V

    .line 169
    .line 170
    .line 171
    :cond_5
    :goto_1
    return-void

    .line 172
    nop

    .line 173
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
