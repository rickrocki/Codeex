.class public final synthetic Li72;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Li72;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Li72;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Li72;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    iput-object p3, p0, Li72;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget-byte v0, p0, Li72;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Li72;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v2, p0, Li72;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object p0, p0, Li72;->X:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Lcom/dsh/mobile/VoiceOnDeviceModule;

    .line 13
    .line 14
    check-cast v2, Lcom/dsh/mobile/VoiceStreamSession;

    .line 15
    .line 16
    check-cast v1, [F

    .line 17
    .line 18
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->d(Lcom/dsh/mobile/VoiceOnDeviceModule;Lcom/dsh/mobile/VoiceStreamSession;[F)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :pswitch_0
    check-cast p0, Lcom/facebook/react/bridge/Promise;

    .line 23
    .line 24
    check-cast v2, Lcom/dsh/mobile/VoiceOnDeviceModule;

    .line 25
    .line 26
    check-cast v1, Lsy0;

    .line 27
    .line 28
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->i(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/VoiceOnDeviceModule;Lsy0;)V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :pswitch_1
    check-cast p0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 33
    .line 34
    check-cast v2, Lhk2;

    .line 35
    .line 36
    check-cast v1, Lf53;

    .line 37
    .line 38
    invoke-static {}, Lny3;->b()Z

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    const-string v3, "Surface update cancellation should only occur on main thread."

    .line 43
    .line 44
    invoke-static {v3, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 45
    .line 46
    .line 47
    const/4 v0, 0x1

    .line 48
    invoke-virtual {p0, v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 49
    .line 50
    .line 51
    iget-object p0, v2, Lgk2;->b:Lhx;

    .line 52
    .line 53
    iget-object p0, p0, Lhx;->Y:Ljava/lang/Object;

    .line 54
    .line 55
    check-cast p0, Ljava/util/ArrayList;

    .line 56
    .line 57
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    iget-object p0, v2, Lgk2;->e:Ljava/util/ArrayList;

    .line 61
    .line 62
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    return-void

    .line 66
    :pswitch_2
    check-cast p0, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 67
    .line 68
    check-cast v2, Ljava/lang/String;

    .line 69
    .line 70
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;

    .line 71
    .line 72
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/TaskKeepAliveService;->p(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Migrated;)V

    .line 73
    .line 74
    .line 75
    return-void

    .line 76
    :pswitch_3
    check-cast p0, Lgt2;

    .line 77
    .line 78
    check-cast v2, Lct2;

    .line 79
    .line 80
    check-cast v1, Lu80;

    .line 81
    .line 82
    iget-object p0, p0, Lgt2;->f:Lft2;

    .line 83
    .line 84
    invoke-virtual {p0}, Lft2;->a()V

    .line 85
    .line 86
    .line 87
    iget-boolean v0, p0, Lft2;->c0:Z

    .line 88
    .line 89
    const/4 v3, 0x0

    .line 90
    if-eqz v0, :cond_0

    .line 91
    .line 92
    iput-boolean v3, p0, Lft2;->c0:Z

    .line 93
    .line 94
    invoke-virtual {v2}, Lct2;->c()Z

    .line 95
    .line 96
    .line 97
    iget-object p0, v2, Lct2;->k:Lcn;

    .line 98
    .line 99
    const/4 v0, 0x0

    .line 100
    invoke-virtual {p0, v0}, Lcn;->b(Ljava/lang/Object;)Z

    .line 101
    .line 102
    .line 103
    goto :goto_0

    .line 104
    :cond_0
    iput-object v2, p0, Lft2;->X:Lct2;

    .line 105
    .line 106
    iput-object v1, p0, Lft2;->Z:Lu80;

    .line 107
    .line 108
    iget-object v0, v2, Lct2;->b:Landroid/util/Size;

    .line 109
    .line 110
    iput-object v0, p0, Lft2;->W:Landroid/util/Size;

    .line 111
    .line 112
    iput-boolean v3, p0, Lft2;->b0:Z

    .line 113
    .line 114
    invoke-virtual {p0}, Lft2;->b()Z

    .line 115
    .line 116
    .line 117
    move-result v1

    .line 118
    if-nez v1, :cond_1

    .line 119
    .line 120
    const-string v1, "SurfaceViewImpl"

    .line 121
    .line 122
    const-string v2, "Wait for new Surface creation."

    .line 123
    .line 124
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 125
    .line 126
    .line 127
    iget-object p0, p0, Lft2;->d0:Lgt2;

    .line 128
    .line 129
    iget-object p0, p0, Lgt2;->e:Landroid/view/SurfaceView;

    .line 130
    .line 131
    invoke-virtual {p0}, Landroid/view/SurfaceView;->getHolder()Landroid/view/SurfaceHolder;

    .line 132
    .line 133
    .line 134
    move-result-object p0

    .line 135
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 136
    .line 137
    .line 138
    move-result v1

    .line 139
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 140
    .line 141
    .line 142
    move-result v0

    .line 143
    invoke-interface {p0, v1, v0}, Landroid/view/SurfaceHolder;->setFixedSize(II)V

    .line 144
    .line 145
    .line 146
    :cond_1
    :goto_0
    return-void

    .line 147
    :pswitch_4
    check-cast p0, Lpe;

    .line 148
    .line 149
    check-cast v2, Lts2;

    .line 150
    .line 151
    check-cast v1, Ljava/util/Map$Entry;

    .line 152
    .line 153
    invoke-virtual {p0, v2, v1}, Lpe;->k(Lts2;Ljava/util/Map$Entry;)V

    .line 154
    .line 155
    .line 156
    return-void

    .line 157
    :pswitch_5
    check-cast p0, Lcom/dsh/mobile/SpeakModule;

    .line 158
    .line 159
    check-cast v2, Ljava/lang/String;

    .line 160
    .line 161
    check-cast v1, Lcom/facebook/react/bridge/Promise;

    .line 162
    .line 163
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/SpeakModule;->a(Lcom/dsh/mobile/SpeakModule;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 164
    .line 165
    .line 166
    return-void

    .line 167
    :pswitch_6
    check-cast p0, Ljava/lang/String;

    .line 168
    .line 169
    check-cast v2, Landroid/content/Context;

    .line 170
    .line 171
    check-cast v1, Lcom/facebook/react/bridge/Promise;

    .line 172
    .line 173
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/SettledLogStore;->d(Ljava/lang/String;Landroid/content/Context;Lcom/facebook/react/bridge/Promise;)V

    .line 174
    .line 175
    .line 176
    return-void

    .line 177
    :pswitch_7
    check-cast p0, Lcom/facebook/react/bridge/ReadableArray;

    .line 178
    .line 179
    check-cast v2, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 180
    .line 181
    check-cast v1, Lcom/facebook/react/bridge/Promise;

    .line 182
    .line 183
    invoke-static {p0, v2, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->h(Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/bridge/Promise;)V

    .line 184
    .line 185
    .line 186
    return-void

    .line 187
    :pswitch_8
    check-cast p0, Lcom/facebook/react/ReactInstanceManager;

    .line 188
    .line 189
    check-cast v2, [Lcom/facebook/react/ReactInstanceEventListener;

    .line 190
    .line 191
    check-cast v1, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 192
    .line 193
    invoke-static {p0, v2, v1}, Lcom/facebook/react/ReactInstanceManager;->f(Lcom/facebook/react/ReactInstanceManager;[Lcom/facebook/react/ReactInstanceEventListener;Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 194
    .line 195
    .line 196
    return-void

    .line 197
    :pswitch_9
    check-cast p0, [B

    .line 198
    .line 199
    check-cast v2, Lcom/facebook/react/bridge/Promise;

    .line 200
    .line 201
    check-cast v1, Lcom/dsh/mobile/QRCodeModule;

    .line 202
    .line 203
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/QRCodeModule;->f([BLcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/QRCodeModule;)V

    .line 204
    .line 205
    .line 206
    return-void

    .line 207
    :pswitch_a
    check-cast p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;

    .line 208
    .line 209
    check-cast v2, Landroid/view/View;

    .line 210
    .line 211
    check-cast v1, Landroid/view/View;

    .line 212
    .line 213
    invoke-static {p0, v2, v1}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->a(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/View;Landroid/view/View;)V

    .line 214
    .line 215
    .line 216
    return-void

    .line 217
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_a
        :pswitch_9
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
