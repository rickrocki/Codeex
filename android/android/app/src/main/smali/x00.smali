.class public final synthetic Lx00;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;

.field public final synthetic b0:Ljava/lang/Object;

.field public final synthetic c0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)V
    .locals 1

    .line 1
    const/16 v0, 0x8

    .line 2
    .line 3
    iput-byte v0, p0, Lx00;->W:B

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    iput-object p1, p0, Lx00;->X:Ljava/lang/Object;

    .line 9
    .line 10
    iput-object p2, p0, Lx00;->b0:Ljava/lang/Object;

    .line 11
    .line 12
    iput-object p3, p0, Lx00;->Y:Ljava/lang/Object;

    .line 13
    .line 14
    iput-object p4, p0, Lx00;->c0:Ljava/lang/Object;

    .line 15
    .line 16
    iput-object p5, p0, Lx00;->Z:Ljava/lang/Object;

    .line 17
    .line 18
    iput-object p6, p0, Lx00;->a0:Ljava/lang/Object;

    .line 19
    .line 20
    return-void
.end method

.method public synthetic constructor <init>(Lcom/facebook/react/bridge/ReactContextBaseJavaModule;Landroid/app/Activity;Landroid/net/Uri;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;B)V
    .locals 0

    .line 21
    iput-byte p7, p0, Lx00;->W:B

    iput-object p1, p0, Lx00;->X:Ljava/lang/Object;

    iput-object p2, p0, Lx00;->a0:Ljava/lang/Object;

    iput-object p3, p0, Lx00;->b0:Ljava/lang/Object;

    iput-object p4, p0, Lx00;->Y:Ljava/lang/Object;

    iput-object p5, p0, Lx00;->Z:Ljava/lang/Object;

    iput-object p6, p0, Lx00;->c0:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/io/File;Lcom/facebook/react/bridge/ReactContextBaseJavaModule;Lcom/facebook/react/bridge/Promise;Ljava/lang/String;Landroid/app/Activity;Ljava/lang/String;B)V
    .locals 0

    .line 22
    iput-byte p7, p0, Lx00;->W:B

    iput-object p1, p0, Lx00;->X:Ljava/lang/Object;

    iput-object p2, p0, Lx00;->a0:Ljava/lang/Object;

    iput-object p3, p0, Lx00;->c0:Ljava/lang/Object;

    iput-object p4, p0, Lx00;->Y:Ljava/lang/Object;

    iput-object p5, p0, Lx00;->b0:Ljava/lang/Object;

    iput-object p6, p0, Lx00;->Z:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 23
    iput-byte p7, p0, Lx00;->W:B

    iput-object p1, p0, Lx00;->X:Ljava/lang/Object;

    iput-object p2, p0, Lx00;->Y:Ljava/lang/Object;

    iput-object p3, p0, Lx00;->Z:Ljava/lang/Object;

    iput-object p4, p0, Lx00;->a0:Ljava/lang/Object;

    iput-object p5, p0, Lx00;->b0:Ljava/lang/Object;

    iput-object p6, p0, Lx00;->c0:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 13

    .line 1
    iget-byte v0, p0, Lx00;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lx00;->a0:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v2, p0, Lx00;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object v3, p0, Lx00;->c0:Ljava/lang/Object;

    .line 8
    .line 9
    iget-object v4, p0, Lx00;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    iget-object v5, p0, Lx00;->b0:Ljava/lang/Object;

    .line 12
    .line 13
    iget-object p0, p0, Lx00;->X:Ljava/lang/Object;

    .line 14
    .line 15
    packed-switch v0, :pswitch_data_0

    .line 16
    .line 17
    .line 18
    move-object v6, p0

    .line 19
    check-cast v6, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 20
    .line 21
    move-object v7, v5

    .line 22
    check-cast v7, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 23
    .line 24
    move-object v8, v4

    .line 25
    check-cast v8, Ljava/lang/String;

    .line 26
    .line 27
    move-object v9, v3

    .line 28
    check-cast v9, [B

    .line 29
    .line 30
    move-object v10, v2

    .line 31
    check-cast v10, Ljava/lang/String;

    .line 32
    .line 33
    move-object v11, v1

    .line 34
    check-cast v11, Ljava/lang/String;

    .line 35
    .line 36
    invoke-static/range {v6 .. v11}, Lcom/dsh/mobile/TaskKeepAliveService;->g(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    return-void

    .line 40
    :pswitch_0
    move-object v0, p0

    .line 41
    check-cast v0, Lcom/dsh/mobile/StreamModule;

    .line 42
    .line 43
    check-cast v4, Ljava/lang/String;

    .line 44
    .line 45
    check-cast v2, Ljava/lang/String;

    .line 46
    .line 47
    check-cast v1, Ljava/lang/String;

    .line 48
    .line 49
    check-cast v5, Ljava/lang/String;

    .line 50
    .line 51
    check-cast v3, Ljava/util/Map;

    .line 52
    .line 53
    move-object v12, v3

    .line 54
    move-object v3, v1

    .line 55
    move-object v1, v4

    .line 56
    move-object v4, v5

    .line 57
    move-object v5, v12

    .line 58
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/StreamModule;->b(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V

    .line 59
    .line 60
    .line 61
    return-void

    .line 62
    :pswitch_1
    move-object v6, p0

    .line 63
    check-cast v6, Lcom/dsh/mobile/ShareOutModule;

    .line 64
    .line 65
    move-object v7, v1

    .line 66
    check-cast v7, Landroid/app/Activity;

    .line 67
    .line 68
    move-object v8, v5

    .line 69
    check-cast v8, Landroid/net/Uri;

    .line 70
    .line 71
    move-object v9, v4

    .line 72
    check-cast v9, Ljava/lang/String;

    .line 73
    .line 74
    move-object v10, v2

    .line 75
    check-cast v10, Ljava/lang/String;

    .line 76
    .line 77
    move-object v11, v3

    .line 78
    check-cast v11, Lcom/facebook/react/bridge/Promise;

    .line 79
    .line 80
    invoke-static/range {v6 .. v11}, Lcom/dsh/mobile/ShareOutModule;->c(Lcom/dsh/mobile/ShareOutModule;Landroid/app/Activity;Landroid/net/Uri;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 81
    .line 82
    .line 83
    return-void

    .line 84
    :pswitch_2
    move-object v0, p0

    .line 85
    check-cast v0, Ljava/io/File;

    .line 86
    .line 87
    check-cast v1, Lcom/dsh/mobile/ShareOutModule;

    .line 88
    .line 89
    check-cast v3, Lcom/facebook/react/bridge/Promise;

    .line 90
    .line 91
    check-cast v4, Ljava/lang/String;

    .line 92
    .line 93
    check-cast v5, Landroid/app/Activity;

    .line 94
    .line 95
    check-cast v2, Ljava/lang/String;

    .line 96
    .line 97
    move-object v12, v5

    .line 98
    move-object v5, v2

    .line 99
    move-object v2, v3

    .line 100
    move-object v3, v4

    .line 101
    move-object v4, v12

    .line 102
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/ShareOutModule;->a(Ljava/io/File;Lcom/dsh/mobile/ShareOutModule;Lcom/facebook/react/bridge/Promise;Ljava/lang/String;Landroid/app/Activity;Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    return-void

    .line 106
    :pswitch_3
    move-object v6, p0

    .line 107
    check-cast v6, Ljava/io/File;

    .line 108
    .line 109
    move-object v7, v1

    .line 110
    check-cast v7, Lcom/dsh/mobile/OpenFileModule;

    .line 111
    .line 112
    move-object v8, v3

    .line 113
    check-cast v8, Lcom/facebook/react/bridge/Promise;

    .line 114
    .line 115
    move-object v9, v4

    .line 116
    check-cast v9, Ljava/lang/String;

    .line 117
    .line 118
    move-object v10, v5

    .line 119
    check-cast v10, Landroid/app/Activity;

    .line 120
    .line 121
    move-object v11, v2

    .line 122
    check-cast v11, Ljava/lang/String;

    .line 123
    .line 124
    invoke-static/range {v6 .. v11}, Lcom/dsh/mobile/OpenFileModule;->a(Ljava/io/File;Lcom/dsh/mobile/OpenFileModule;Lcom/facebook/react/bridge/Promise;Ljava/lang/String;Landroid/app/Activity;Ljava/lang/String;)V

    .line 125
    .line 126
    .line 127
    return-void

    .line 128
    :pswitch_4
    move-object v0, p0

    .line 129
    check-cast v0, Lcom/dsh/mobile/OpenFileModule;

    .line 130
    .line 131
    check-cast v1, Landroid/app/Activity;

    .line 132
    .line 133
    check-cast v5, Landroid/net/Uri;

    .line 134
    .line 135
    check-cast v4, Ljava/lang/String;

    .line 136
    .line 137
    check-cast v2, Ljava/lang/String;

    .line 138
    .line 139
    check-cast v3, Lcom/facebook/react/bridge/Promise;

    .line 140
    .line 141
    move-object v12, v4

    .line 142
    move-object v4, v2

    .line 143
    move-object v2, v5

    .line 144
    move-object v5, v3

    .line 145
    move-object v3, v12

    .line 146
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/OpenFileModule;->b(Lcom/dsh/mobile/OpenFileModule;Landroid/app/Activity;Landroid/net/Uri;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 147
    .line 148
    .line 149
    return-void

    .line 150
    :pswitch_5
    move-object v6, p0

    .line 151
    check-cast v6, Lcom/dsh/mobile/KeepAliveModule;

    .line 152
    .line 153
    move-object v7, v4

    .line 154
    check-cast v7, Ljava/lang/String;

    .line 155
    .line 156
    move-object v8, v2

    .line 157
    check-cast v8, Ljava/lang/String;

    .line 158
    .line 159
    move-object v9, v1

    .line 160
    check-cast v9, Ljava/lang/String;

    .line 161
    .line 162
    move-object v10, v5

    .line 163
    check-cast v10, Ljava/lang/String;

    .line 164
    .line 165
    move-object v11, v3

    .line 166
    check-cast v11, Ljava/lang/String;

    .line 167
    .line 168
    invoke-static/range {v6 .. v11}, Lcom/dsh/mobile/KeepAliveModule;->a(Lcom/dsh/mobile/KeepAliveModule;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 169
    .line 170
    .line 171
    return-void

    .line 172
    :pswitch_6
    move-object v0, p0

    .line 173
    check-cast v0, Lcd0;

    .line 174
    .line 175
    check-cast v4, Lgt;

    .line 176
    .line 177
    check-cast v2, Lgt;

    .line 178
    .line 179
    check-cast v1, Lts2;

    .line 180
    .line 181
    check-cast v5, Lts2;

    .line 182
    .line 183
    check-cast v3, Ljava/util/Map$Entry;

    .line 184
    .line 185
    move-object v12, v3

    .line 186
    move-object v3, v1

    .line 187
    move-object v1, v4

    .line 188
    move-object v4, v5

    .line 189
    move-object v5, v12

    .line 190
    invoke-virtual/range {v0 .. v5}, Lcd0;->e(Lgt;Lgt;Lts2;Lts2;Ljava/util/Map$Entry;)V

    .line 191
    .line 192
    .line 193
    return-void

    .line 194
    :pswitch_7
    move-object v6, p0

    .line 195
    check-cast v6, Lcom/dsh/mobile/CipherModule;

    .line 196
    .line 197
    move-object v7, v4

    .line 198
    check-cast v7, Ljava/lang/String;

    .line 199
    .line 200
    move-object v8, v2

    .line 201
    check-cast v8, Ljava/lang/String;

    .line 202
    .line 203
    move-object v9, v1

    .line 204
    check-cast v9, Ljava/lang/String;

    .line 205
    .line 206
    move-object v10, v5

    .line 207
    check-cast v10, Ljava/lang/String;

    .line 208
    .line 209
    move-object v11, v3

    .line 210
    check-cast v11, Lcom/facebook/react/bridge/Promise;

    .line 211
    .line 212
    invoke-static/range {v6 .. v11}, Lcom/dsh/mobile/CipherModule;->a(Lcom/dsh/mobile/CipherModule;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 213
    .line 214
    .line 215
    return-void

    .line 216
    nop

    .line 217
    :pswitch_data_0
    .packed-switch 0x0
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
