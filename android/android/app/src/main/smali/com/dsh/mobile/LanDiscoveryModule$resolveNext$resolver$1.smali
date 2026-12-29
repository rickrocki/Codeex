.class public final Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/net/nsd/NsdManager$ResolveListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/LanDiscoveryModule;->resolveNext(I)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $own:I

.field final synthetic this$0:Lcom/dsh/mobile/LanDiscoveryModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/LanDiscoveryModule;I)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;->this$0:Lcom/dsh/mobile/LanDiscoveryModule;

    .line 2
    .line 3
    iput p2, p0, Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;->$own:I

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public static synthetic a(ILcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;->onResolveFailed$lambda$0(ILcom/dsh/mobile/LanDiscoveryModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(ILcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdServiceInfo;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;->onServiceResolved$lambda$1(ILcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdServiceInfo;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final onResolveFailed$lambda$0(ILcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 1

    .line 1
    invoke-static {p1}, Lcom/dsh/mobile/LanDiscoveryModule;->access$getGeneration$p(Lcom/dsh/mobile/LanDiscoveryModule;)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-ne p0, v0, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    invoke-static {p1, v0}, Lcom/dsh/mobile/LanDiscoveryModule;->access$setActiveResolve$p(Lcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdManager$ResolveListener;)V

    .line 9
    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    invoke-static {p1, v0}, Lcom/dsh/mobile/LanDiscoveryModule;->access$setResolving$p(Lcom/dsh/mobile/LanDiscoveryModule;Z)V

    .line 13
    .line 14
    .line 15
    invoke-static {p1, p0}, Lcom/dsh/mobile/LanDiscoveryModule;->access$resolveNext(Lcom/dsh/mobile/LanDiscoveryModule;I)V

    .line 16
    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method private static final onServiceResolved$lambda$1(ILcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdServiceInfo;)V
    .locals 9

    .line 1
    invoke-static {p1}, Lcom/dsh/mobile/LanDiscoveryModule;->access$getGeneration$p(Lcom/dsh/mobile/LanDiscoveryModule;)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eq p0, v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    invoke-virtual {p2}, Landroid/net/nsd/NsdServiceInfo;->getAttributes()Ljava/util/Map;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    const-string v1, "id"

    .line 13
    .line 14
    invoke-interface {v0, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    check-cast v0, [B

    .line 19
    .line 20
    const/4 v1, 0x0

    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    new-instance v2, Ljava/lang/String;

    .line 24
    .line 25
    sget-object v3, Lr00;->a:Ljava/nio/charset/Charset;

    .line 26
    .line 27
    invoke-direct {v2, v0, v3}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 28
    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_1
    move-object v2, v1

    .line 32
    :goto_0
    if-nez v2, :cond_2

    .line 33
    .line 34
    const-string v2, ""

    .line 35
    .line 36
    :cond_2
    invoke-virtual {p2}, Landroid/net/nsd/NsdServiceInfo;->getAttributes()Ljava/util/Map;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    const-string v3, "v"

    .line 41
    .line 42
    invoke-interface {v0, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    check-cast v0, [B

    .line 47
    .line 48
    if-eqz v0, :cond_3

    .line 49
    .line 50
    new-instance v3, Ljava/lang/String;

    .line 51
    .line 52
    sget-object v4, Lr00;->a:Ljava/nio/charset/Charset;

    .line 53
    .line 54
    invoke-direct {v3, v0, v4}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 55
    .line 56
    .line 57
    goto :goto_1

    .line 58
    :cond_3
    move-object v3, v1

    .line 59
    :goto_1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 60
    .line 61
    const/16 v4, 0x22

    .line 62
    .line 63
    if-lt v0, v4, :cond_5

    .line 64
    .line 65
    invoke-static {p2}, Lg6;->f(Landroid/net/nsd/NsdServiceInfo;)Ljava/util/List;

    .line 66
    .line 67
    .line 68
    move-result-object v0

    .line 69
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 70
    .line 71
    .line 72
    new-instance v4, Ljava/util/ArrayList;

    .line 73
    .line 74
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 75
    .line 76
    .line 77
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 78
    .line 79
    .line 80
    move-result-object v0

    .line 81
    :cond_4
    :goto_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 82
    .line 83
    .line 84
    move-result v5

    .line 85
    if-eqz v5, :cond_7

    .line 86
    .line 87
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 88
    .line 89
    .line 90
    move-result-object v5

    .line 91
    check-cast v5, Ljava/net/InetAddress;

    .line 92
    .line 93
    invoke-virtual {v5}, Ljava/net/InetAddress;->getHostAddress()Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v5

    .line 97
    if-eqz v5, :cond_4

    .line 98
    .line 99
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    goto :goto_2

    .line 103
    :cond_5
    invoke-virtual {p2}, Landroid/net/nsd/NsdServiceInfo;->getHost()Ljava/net/InetAddress;

    .line 104
    .line 105
    .line 106
    move-result-object v0

    .line 107
    if-eqz v0, :cond_6

    .line 108
    .line 109
    invoke-virtual {v0}, Ljava/net/InetAddress;->getHostAddress()Ljava/lang/String;

    .line 110
    .line 111
    .line 112
    move-result-object v0

    .line 113
    goto :goto_3

    .line 114
    :cond_6
    move-object v0, v1

    .line 115
    :goto_3
    invoke-static {v0}, Lq20;->h(Ljava/lang/Object;)Ljava/util/List;

    .line 116
    .line 117
    .line 118
    move-result-object v4

    .line 119
    :cond_7
    new-instance v0, Ljava/util/ArrayList;

    .line 120
    .line 121
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 122
    .line 123
    .line 124
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 125
    .line 126
    .line 127
    move-result-object v4

    .line 128
    :cond_8
    :goto_4
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 129
    .line 130
    .line 131
    move-result v5

    .line 132
    if-eqz v5, :cond_9

    .line 133
    .line 134
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 135
    .line 136
    .line 137
    move-result-object v5

    .line 138
    move-object v6, v5

    .line 139
    check-cast v6, Ljava/lang/String;

    .line 140
    .line 141
    invoke-virtual {v6}, Ljava/lang/String;->length()I

    .line 142
    .line 143
    .line 144
    move-result v6

    .line 145
    if-lez v6, :cond_8

    .line 146
    .line 147
    invoke-virtual {v0, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    goto :goto_4

    .line 151
    :cond_9
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 152
    .line 153
    .line 154
    move-result v4

    .line 155
    if-lez v4, :cond_a

    .line 156
    .line 157
    const-string v4, "1"

    .line 158
    .line 159
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 160
    .line 161
    .line 162
    move-result v3

    .line 163
    if-eqz v3, :cond_a

    .line 164
    .line 165
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 166
    .line 167
    .line 168
    move-result v3

    .line 169
    if-nez v3, :cond_a

    .line 170
    .line 171
    invoke-virtual {p2}, Landroid/net/nsd/NsdServiceInfo;->getPort()I

    .line 172
    .line 173
    .line 174
    move-result v3

    .line 175
    const/4 v4, 0x1

    .line 176
    if-gt v4, v3, :cond_a

    .line 177
    .line 178
    const/high16 v5, 0x10000

    .line 179
    .line 180
    if-ge v3, v5, :cond_a

    .line 181
    .line 182
    invoke-static {p1}, Lcom/dsh/mobile/LanDiscoveryModule;->access$getRows$p(Lcom/dsh/mobile/LanDiscoveryModule;)Ljava/util/LinkedHashMap;

    .line 183
    .line 184
    .line 185
    move-result-object v3

    .line 186
    invoke-virtual {p2}, Landroid/net/nsd/NsdServiceInfo;->getServiceName()Ljava/lang/String;

    .line 187
    .line 188
    .line 189
    move-result-object v5

    .line 190
    invoke-virtual {p2}, Landroid/net/nsd/NsdServiceInfo;->getPort()I

    .line 191
    .line 192
    .line 193
    move-result v6

    .line 194
    new-instance v7, Ljava/lang/StringBuilder;

    .line 195
    .line 196
    invoke-direct {v7, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 197
    .line 198
    .line 199
    const-string v8, "|"

    .line 200
    .line 201
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 202
    .line 203
    .line 204
    invoke-virtual {v7, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 205
    .line 206
    .line 207
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 208
    .line 209
    .line 210
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 211
    .line 212
    .line 213
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 214
    .line 215
    .line 216
    move-result-object v5

    .line 217
    new-instance v6, Li12;

    .line 218
    .line 219
    const-string v7, "instanceId"

    .line 220
    .line 221
    invoke-direct {v6, v7, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 222
    .line 223
    .line 224
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 225
    .line 226
    .line 227
    move-result-object v2

    .line 228
    new-instance v4, Li12;

    .line 229
    .line 230
    const-string v7, "version"

    .line 231
    .line 232
    invoke-direct {v4, v7, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 233
    .line 234
    .line 235
    new-instance v2, Li12;

    .line 236
    .line 237
    const-string v7, "addresses"

    .line 238
    .line 239
    invoke-direct {v2, v7, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 240
    .line 241
    .line 242
    invoke-virtual {p2}, Landroid/net/nsd/NsdServiceInfo;->getPort()I

    .line 243
    .line 244
    .line 245
    move-result p2

    .line 246
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 247
    .line 248
    .line 249
    move-result-object p2

    .line 250
    new-instance v0, Li12;

    .line 251
    .line 252
    const-string v7, "port"

    .line 253
    .line 254
    invoke-direct {v0, v7, p2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 255
    .line 256
    .line 257
    filled-new-array {v6, v4, v2, v0}, [Li12;

    .line 258
    .line 259
    .line 260
    move-result-object p2

    .line 261
    invoke-static {p2}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 262
    .line 263
    .line 264
    move-result-object p2

    .line 265
    invoke-interface {v3, v5, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 266
    .line 267
    .line 268
    :cond_a
    invoke-static {p1, v1}, Lcom/dsh/mobile/LanDiscoveryModule;->access$setActiveResolve$p(Lcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdManager$ResolveListener;)V

    .line 269
    .line 270
    .line 271
    const/4 p2, 0x0

    .line 272
    invoke-static {p1, p2}, Lcom/dsh/mobile/LanDiscoveryModule;->access$setResolving$p(Lcom/dsh/mobile/LanDiscoveryModule;Z)V

    .line 273
    .line 274
    .line 275
    invoke-static {p1, p0}, Lcom/dsh/mobile/LanDiscoveryModule;->access$resolveNext(Lcom/dsh/mobile/LanDiscoveryModule;I)V

    .line 276
    .line 277
    .line 278
    return-void
.end method


# virtual methods
.method public onResolveFailed(Landroid/net/nsd/NsdServiceInfo;I)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;->this$0:Lcom/dsh/mobile/LanDiscoveryModule;

    .line 5
    .line 6
    invoke-static {p1}, Lcom/dsh/mobile/LanDiscoveryModule;->access$getHandler$p(Lcom/dsh/mobile/LanDiscoveryModule;)Landroid/os/Handler;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    iget p2, p0, Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;->$own:I

    .line 11
    .line 12
    iget-object p0, p0, Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;->this$0:Lcom/dsh/mobile/LanDiscoveryModule;

    .line 13
    .line 14
    new-instance v0, Lgk1;

    .line 15
    .line 16
    const/4 v1, 0x1

    .line 17
    invoke-direct {v0, p2, p0, v1}, Lgk1;-><init>(ILcom/dsh/mobile/LanDiscoveryModule;B)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p1, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public onServiceResolved(Landroid/net/nsd/NsdServiceInfo;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;->this$0:Lcom/dsh/mobile/LanDiscoveryModule;

    .line 5
    .line 6
    invoke-static {v0}, Lcom/dsh/mobile/LanDiscoveryModule;->access$getHandler$p(Lcom/dsh/mobile/LanDiscoveryModule;)Landroid/os/Handler;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    iget v1, p0, Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;->$own:I

    .line 11
    .line 12
    iget-object p0, p0, Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;->this$0:Lcom/dsh/mobile/LanDiscoveryModule;

    .line 13
    .line 14
    new-instance v2, Lfk1;

    .line 15
    .line 16
    const/4 v3, 0x1

    .line 17
    invoke-direct {v2, v1, p0, p1, v3}, Lfk1;-><init>(ILcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdServiceInfo;B)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0, v2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method
