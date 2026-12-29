.class public abstract Lp50;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Landroid/net/ConnectivityManager;

.field public final b:Landroid/net/wifi/WifiManager;

.field public final c:Landroid/telephony/TelephonyManager;

.field public final d:Lcom/facebook/react/bridge/ReactApplicationContext;

.field public e:Z

.field public f:I

.field public g:I

.field public h:Z

.field public i:Ljava/lang/Boolean;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-boolean v0, p0, Lp50;->e:Z

    .line 6
    .line 7
    const/4 v1, 0x5

    .line 8
    iput v1, p0, Lp50;->f:I

    .line 9
    .line 10
    iput v0, p0, Lp50;->g:I

    .line 11
    .line 12
    iput-boolean v0, p0, Lp50;->h:Z

    .line 13
    .line 14
    iput-object p1, p0, Lp50;->d:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 15
    .line 16
    const-string v0, "connectivity"

    .line 17
    .line 18
    invoke-virtual {p1, v0}, Lcom/facebook/react/bridge/ReactContext;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    check-cast v0, Landroid/net/ConnectivityManager;

    .line 23
    .line 24
    iput-object v0, p0, Lp50;->a:Landroid/net/ConnectivityManager;

    .line 25
    .line 26
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    const-string v1, "wifi"

    .line 31
    .line 32
    invoke-virtual {v0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    check-cast v0, Landroid/net/wifi/WifiManager;

    .line 37
    .line 38
    iput-object v0, p0, Lp50;->b:Landroid/net/wifi/WifiManager;

    .line 39
    .line 40
    const-string v0, "phone"

    .line 41
    .line 42
    invoke-virtual {p1, v0}, Lcom/facebook/react/bridge/ReactContext;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    check-cast p1, Landroid/telephony/TelephonyManager;

    .line 47
    .line 48
    iput-object p1, p0, Lp50;->c:Landroid/telephony/TelephonyManager;

    .line 49
    .line 50
    return-void
.end method

.method public static b(Ljava/net/InetAddress;)Ljava/lang/String;
    .locals 4

    .line 1
    invoke-static {p0}, Ljava/net/NetworkInterface;->getByInetAddress(Ljava/net/InetAddress;)Ljava/net/NetworkInterface;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/net/NetworkInterface;->getInterfaceAddresses()Ljava/util/List;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    :cond_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-eqz v0, :cond_1

    .line 18
    .line 19
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    check-cast v0, Ljava/net/InterfaceAddress;

    .line 24
    .line 25
    invoke-virtual {v0}, Ljava/net/InterfaceAddress;->getAddress()Ljava/net/InetAddress;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    invoke-virtual {v1}, Ljava/net/InetAddress;->getAddress()[B

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    array-length v1, v1

    .line 34
    const/4 v2, 0x4

    .line 35
    if-ne v1, v2, :cond_0

    .line 36
    .line 37
    invoke-virtual {v0}, Ljava/net/InterfaceAddress;->getNetworkPrefixLength()S

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    goto :goto_0

    .line 42
    :cond_1
    const/4 p0, 0x0

    .line 43
    :goto_0
    rsub-int/lit8 p0, p0, 0x20

    .line 44
    .line 45
    const/4 v0, -0x1

    .line 46
    shl-int/2addr v0, p0

    .line 47
    sget-object p0, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 48
    .line 49
    shr-int/lit8 p0, v0, 0x18

    .line 50
    .line 51
    and-int/lit16 p0, p0, 0xff

    .line 52
    .line 53
    shr-int/lit8 v1, v0, 0x10

    .line 54
    .line 55
    and-int/lit16 v1, v1, 0xff

    .line 56
    .line 57
    shr-int/lit8 v2, v0, 0x8

    .line 58
    .line 59
    and-int/lit16 v2, v2, 0xff

    .line 60
    .line 61
    and-int/lit16 v0, v0, 0xff

    .line 62
    .line 63
    new-instance v3, Ljava/lang/StringBuilder;

    .line 64
    .line 65
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 66
    .line 67
    .line 68
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    const-string p0, "."

    .line 72
    .line 73
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    return-object p0
.end method


# virtual methods
.method public final a(Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;
    .locals 12

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, p0, Lp50;->d:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 6
    .line 7
    const-string v2, "android.permission.ACCESS_WIFI_STATE"

    .line 8
    .line 9
    invoke-static {v1, v2}, Luj3;->a(Landroid/content/Context;Ljava/lang/String;)I

    .line 10
    .line 11
    .line 12
    move-result v3

    .line 13
    iget-object v4, p0, Lp50;->b:Landroid/net/wifi/WifiManager;

    .line 14
    .line 15
    const/4 v5, 0x0

    .line 16
    if-nez v3, :cond_1

    .line 17
    .line 18
    if-eqz v4, :cond_0

    .line 19
    .line 20
    invoke-virtual {v4}, Landroid/net/wifi/WifiManager;->isWifiEnabled()Z

    .line 21
    .line 22
    .line 23
    move-result v3

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    move v3, v5

    .line 26
    :goto_0
    const-string v6, "isWifiEnabled"

    .line 27
    .line 28
    invoke-interface {v0, v6, v3}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 29
    .line 30
    .line 31
    :cond_1
    if-eqz p1, :cond_2

    .line 32
    .line 33
    move-object v3, p1

    .line 34
    goto :goto_1

    .line 35
    :cond_2
    iget v3, p0, Lp50;->f:I

    .line 36
    .line 37
    invoke-static {v3}, Lo50;->c(I)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    :goto_1
    const-string v6, "type"

    .line 42
    .line 43
    invoke-interface {v0, v6, v3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    iget v3, p0, Lp50;->f:I

    .line 47
    .line 48
    const/4 v6, 0x4

    .line 49
    invoke-static {v3, v6}, Lc70;->a(II)Z

    .line 50
    .line 51
    .line 52
    move-result v3

    .line 53
    const/4 v7, 0x1

    .line 54
    if-nez v3, :cond_3

    .line 55
    .line 56
    iget v3, p0, Lp50;->f:I

    .line 57
    .line 58
    const/4 v8, 0x5

    .line 59
    invoke-static {v3, v8}, Lc70;->a(II)Z

    .line 60
    .line 61
    .line 62
    move-result v3

    .line 63
    if-nez v3, :cond_3

    .line 64
    .line 65
    move v3, v7

    .line 66
    goto :goto_2

    .line 67
    :cond_3
    move v3, v5

    .line 68
    :goto_2
    const-string v8, "isConnected"

    .line 69
    .line 70
    invoke-interface {v0, v8, v3}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 71
    .line 72
    .line 73
    iget-boolean v8, p0, Lp50;->h:Z

    .line 74
    .line 75
    if-eqz v8, :cond_5

    .line 76
    .line 77
    if-eqz p1, :cond_4

    .line 78
    .line 79
    iget v8, p0, Lp50;->f:I

    .line 80
    .line 81
    invoke-static {v8}, Lo50;->c(I)Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v8

    .line 85
    invoke-virtual {p1, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move-result v8

    .line 89
    if-eqz v8, :cond_5

    .line 90
    .line 91
    :cond_4
    move v8, v7

    .line 92
    goto :goto_3

    .line 93
    :cond_5
    move v8, v5

    .line 94
    :goto_3
    const-string v9, "isInternetReachable"

    .line 95
    .line 96
    invoke-interface {v0, v9, v8}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 97
    .line 98
    .line 99
    if-nez p1, :cond_6

    .line 100
    .line 101
    iget p1, p0, Lp50;->f:I

    .line 102
    .line 103
    invoke-static {p1}, Lo50;->c(I)Ljava/lang/String;

    .line 104
    .line 105
    .line 106
    move-result-object p1

    .line 107
    :cond_6
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 108
    .line 109
    .line 110
    move-result-object v8

    .line 111
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 112
    .line 113
    .line 114
    move-result v9

    .line 115
    const/4 v10, 0x2

    .line 116
    const/4 v11, -0x1

    .line 117
    sparse-switch v9, :sswitch_data_0

    .line 118
    .line 119
    .line 120
    goto :goto_4

    .line 121
    :sswitch_0
    const-string v5, "wifi"

    .line 122
    .line 123
    invoke-virtual {p1, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 124
    .line 125
    .line 126
    move-result p1

    .line 127
    if-eqz p1, :cond_7

    .line 128
    .line 129
    move v5, v10

    .line 130
    goto :goto_5

    .line 131
    :sswitch_1
    const-string v5, "cellular"

    .line 132
    .line 133
    invoke-virtual {p1, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 134
    .line 135
    .line 136
    move-result p1

    .line 137
    if-eqz p1, :cond_7

    .line 138
    .line 139
    move v5, v7

    .line 140
    goto :goto_5

    .line 141
    :sswitch_2
    const-string v9, "ethernet"

    .line 142
    .line 143
    invoke-virtual {p1, v9}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 144
    .line 145
    .line 146
    move-result p1

    .line 147
    if-nez p1, :cond_8

    .line 148
    .line 149
    :cond_7
    :goto_4
    move v5, v11

    .line 150
    :cond_8
    :goto_5
    const-string p1, "subnet"

    .line 151
    .line 152
    const-string v9, "ipAddress"

    .line 153
    .line 154
    packed-switch v5, :pswitch_data_0

    .line 155
    .line 156
    .line 157
    goto/16 :goto_7

    .line 158
    .line 159
    :pswitch_0
    invoke-static {v1, v2}, Luj3;->a(Landroid/content/Context;Ljava/lang/String;)I

    .line 160
    .line 161
    .line 162
    move-result v1

    .line 163
    if-nez v1, :cond_13

    .line 164
    .line 165
    if-eqz v4, :cond_13

    .line 166
    .line 167
    invoke-virtual {v4}, Landroid/net/wifi/WifiManager;->getConnectionInfo()Landroid/net/wifi/WifiInfo;

    .line 168
    .line 169
    .line 170
    move-result-object v1

    .line 171
    if-eqz v1, :cond_13

    .line 172
    .line 173
    :try_start_0
    invoke-virtual {v1}, Landroid/net/wifi/WifiInfo;->getSSID()Ljava/lang/String;

    .line 174
    .line 175
    .line 176
    move-result-object v2

    .line 177
    if-eqz v2, :cond_9

    .line 178
    .line 179
    const-string v4, "<unknown ssid>"

    .line 180
    .line 181
    invoke-virtual {v2, v4}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 182
    .line 183
    .line 184
    move-result v4

    .line 185
    if-nez v4, :cond_9

    .line 186
    .line 187
    const-string v4, "\""

    .line 188
    .line 189
    const-string v5, ""

    .line 190
    .line 191
    invoke-virtual {v2, v4, v5}, Ljava/lang/String;->replace(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Ljava/lang/String;

    .line 192
    .line 193
    .line 194
    move-result-object v2

    .line 195
    const-string v4, "ssid"

    .line 196
    .line 197
    invoke-interface {v8, v4, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 198
    .line 199
    .line 200
    :catch_0
    :cond_9
    :try_start_1
    invoke-virtual {v1}, Landroid/net/wifi/WifiInfo;->getBSSID()Ljava/lang/String;

    .line 201
    .line 202
    .line 203
    move-result-object v2

    .line 204
    if-eqz v2, :cond_a

    .line 205
    .line 206
    const-string v4, "bssid"

    .line 207
    .line 208
    invoke-interface {v8, v4, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 209
    .line 210
    .line 211
    :catch_1
    :cond_a
    :try_start_2
    invoke-virtual {v1}, Landroid/net/wifi/WifiInfo;->getRssi()I

    .line 212
    .line 213
    .line 214
    move-result v2

    .line 215
    const/16 v4, 0x64

    .line 216
    .line 217
    invoke-static {v2, v4}, Landroid/net/wifi/WifiManager;->calculateSignalLevel(II)I

    .line 218
    .line 219
    .line 220
    move-result v2

    .line 221
    const-string v4, "strength"

    .line 222
    .line 223
    invoke-interface {v8, v4, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 224
    .line 225
    .line 226
    :catch_2
    :try_start_3
    invoke-virtual {v1}, Landroid/net/wifi/WifiInfo;->getFrequency()I

    .line 227
    .line 228
    .line 229
    move-result v2

    .line 230
    const-string v4, "frequency"

    .line 231
    .line 232
    invoke-interface {v8, v4, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_3

    .line 233
    .line 234
    .line 235
    :catch_3
    :try_start_4
    invoke-virtual {v1}, Landroid/net/wifi/WifiInfo;->getIpAddress()I

    .line 236
    .line 237
    .line 238
    move-result v2

    .line 239
    int-to-long v4, v2

    .line 240
    invoke-static {v4, v5}, Ljava/math/BigInteger;->valueOf(J)Ljava/math/BigInteger;

    .line 241
    .line 242
    .line 243
    move-result-object v2

    .line 244
    invoke-virtual {v2}, Ljava/math/BigInteger;->toByteArray()[B

    .line 245
    .line 246
    .line 247
    move-result-object v2

    .line 248
    invoke-static {v2}, Lak3;->a([B)V

    .line 249
    .line 250
    .line 251
    invoke-static {v2}, Ljava/net/InetAddress;->getByAddress([B)Ljava/net/InetAddress;

    .line 252
    .line 253
    .line 254
    move-result-object v2

    .line 255
    invoke-virtual {v2}, Ljava/net/InetAddress;->getHostAddress()Ljava/lang/String;

    .line 256
    .line 257
    .line 258
    move-result-object v2

    .line 259
    invoke-interface {v8, v9, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_4

    .line 260
    .line 261
    .line 262
    :catch_4
    :try_start_5
    invoke-virtual {v1}, Landroid/net/wifi/WifiInfo;->getIpAddress()I

    .line 263
    .line 264
    .line 265
    move-result v2

    .line 266
    int-to-long v4, v2

    .line 267
    invoke-static {v4, v5}, Ljava/math/BigInteger;->valueOf(J)Ljava/math/BigInteger;

    .line 268
    .line 269
    .line 270
    move-result-object v2

    .line 271
    invoke-virtual {v2}, Ljava/math/BigInteger;->toByteArray()[B

    .line 272
    .line 273
    .line 274
    move-result-object v2

    .line 275
    invoke-static {v2}, Lak3;->a([B)V

    .line 276
    .line 277
    .line 278
    invoke-static {v2}, Ljava/net/InetAddress;->getByAddress([B)Ljava/net/InetAddress;

    .line 279
    .line 280
    .line 281
    move-result-object v2

    .line 282
    invoke-static {v2}, Lp50;->b(Ljava/net/InetAddress;)Ljava/lang/String;

    .line 283
    .line 284
    .line 285
    move-result-object v2

    .line 286
    invoke-interface {v8, p1, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_5

    .line 287
    .line 288
    .line 289
    :catch_5
    :try_start_6
    invoke-virtual {v1}, Landroid/net/wifi/WifiInfo;->getLinkSpeed()I

    .line 290
    .line 291
    .line 292
    move-result p1

    .line 293
    const-string v2, "linkSpeed"

    .line 294
    .line 295
    invoke-interface {v8, v2, p1}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_6

    .line 296
    .line 297
    .line 298
    :catch_6
    const/16 p1, 0x1d

    .line 299
    .line 300
    :try_start_7
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 301
    .line 302
    if-lt v2, p1, :cond_b

    .line 303
    .line 304
    invoke-static {v1}, Lmj;->c(Landroid/net/wifi/WifiInfo;)I

    .line 305
    .line 306
    .line 307
    move-result v2

    .line 308
    const-string v4, "rxLinkSpeed"

    .line 309
    .line 310
    invoke-interface {v8, v4, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_7

    .line 311
    .line 312
    .line 313
    :catch_7
    :cond_b
    :try_start_8
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 314
    .line 315
    if-lt v2, p1, :cond_13

    .line 316
    .line 317
    invoke-static {v1}, Lmj;->v(Landroid/net/wifi/WifiInfo;)I

    .line 318
    .line 319
    .line 320
    move-result p1

    .line 321
    const-string v1, "txLinkSpeed"

    .line 322
    .line 323
    invoke-interface {v8, v1, p1}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_9

    .line 324
    .line 325
    .line 326
    goto/16 :goto_7

    .line 327
    .line 328
    :pswitch_1
    iget p1, p0, Lp50;->g:I

    .line 329
    .line 330
    if-eqz p1, :cond_10

    .line 331
    .line 332
    if-eq p1, v7, :cond_f

    .line 333
    .line 334
    if-eq p1, v10, :cond_e

    .line 335
    .line 336
    const/4 v1, 0x3

    .line 337
    if-eq p1, v1, :cond_d

    .line 338
    .line 339
    if-ne p1, v6, :cond_c

    .line 340
    .line 341
    const-string p1, "5g"

    .line 342
    .line 343
    goto :goto_6

    .line 344
    :cond_c
    const/4 p0, 0x0

    .line 345
    throw p0

    .line 346
    :cond_d
    const-string p1, "4g"

    .line 347
    .line 348
    goto :goto_6

    .line 349
    :cond_e
    const-string p1, "3g"

    .line 350
    .line 351
    goto :goto_6

    .line 352
    :cond_f
    const-string p1, "2g"

    .line 353
    .line 354
    :goto_6
    const-string v1, "cellularGeneration"

    .line 355
    .line 356
    invoke-interface {v8, v1, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 357
    .line 358
    .line 359
    :cond_10
    iget-object p1, p0, Lp50;->c:Landroid/telephony/TelephonyManager;

    .line 360
    .line 361
    invoke-virtual {p1}, Landroid/telephony/TelephonyManager;->getNetworkOperatorName()Ljava/lang/String;

    .line 362
    .line 363
    .line 364
    move-result-object p1

    .line 365
    if-eqz p1, :cond_13

    .line 366
    .line 367
    const-string v1, "carrier"

    .line 368
    .line 369
    invoke-interface {v8, v1, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 370
    .line 371
    .line 372
    goto :goto_7

    .line 373
    :pswitch_2
    :try_start_9
    invoke-static {}, Ljava/net/NetworkInterface;->getNetworkInterfaces()Ljava/util/Enumeration;

    .line 374
    .line 375
    .line 376
    move-result-object v1

    .line 377
    :cond_11
    invoke-interface {v1}, Ljava/util/Enumeration;->hasMoreElements()Z

    .line 378
    .line 379
    .line 380
    move-result v2

    .line 381
    if-eqz v2, :cond_13

    .line 382
    .line 383
    invoke-interface {v1}, Ljava/util/Enumeration;->nextElement()Ljava/lang/Object;

    .line 384
    .line 385
    .line 386
    move-result-object v2

    .line 387
    check-cast v2, Ljava/net/NetworkInterface;

    .line 388
    .line 389
    invoke-virtual {v2}, Ljava/net/NetworkInterface;->getInetAddresses()Ljava/util/Enumeration;

    .line 390
    .line 391
    .line 392
    move-result-object v2

    .line 393
    :cond_12
    invoke-interface {v2}, Ljava/util/Enumeration;->hasMoreElements()Z

    .line 394
    .line 395
    .line 396
    move-result v4

    .line 397
    if-eqz v4, :cond_11

    .line 398
    .line 399
    invoke-interface {v2}, Ljava/util/Enumeration;->nextElement()Ljava/lang/Object;

    .line 400
    .line 401
    .line 402
    move-result-object v4

    .line 403
    check-cast v4, Ljava/net/InetAddress;

    .line 404
    .line 405
    invoke-virtual {v4}, Ljava/net/InetAddress;->isLoopbackAddress()Z

    .line 406
    .line 407
    .line 408
    move-result v5

    .line 409
    if-nez v5, :cond_12

    .line 410
    .line 411
    instance-of v5, v4, Ljava/net/Inet4Address;

    .line 412
    .line 413
    if-eqz v5, :cond_12

    .line 414
    .line 415
    invoke-virtual {v4}, Ljava/net/InetAddress;->getHostAddress()Ljava/lang/String;

    .line 416
    .line 417
    .line 418
    move-result-object v1

    .line 419
    invoke-interface {v8, v9, v1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 420
    .line 421
    .line 422
    invoke-static {v4}, Lp50;->b(Ljava/net/InetAddress;)Ljava/lang/String;

    .line 423
    .line 424
    .line 425
    move-result-object v1

    .line 426
    invoke-interface {v8, p1, v1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_9
    .catch Ljava/lang/Exception; {:try_start_9 .. :try_end_9} :catch_8

    .line 427
    .line 428
    .line 429
    goto :goto_7

    .line 430
    :catch_8
    move-exception p1

    .line 431
    invoke-virtual {p1}, Ljava/lang/Throwable;->printStackTrace()V

    .line 432
    .line 433
    .line 434
    :catch_9
    :cond_13
    :goto_7
    if-eqz v3, :cond_15

    .line 435
    .line 436
    iget-object p0, p0, Lp50;->a:Landroid/net/ConnectivityManager;

    .line 437
    .line 438
    if-eqz p0, :cond_14

    .line 439
    .line 440
    invoke-virtual {p0}, Landroid/net/ConnectivityManager;->isActiveNetworkMetered()Z

    .line 441
    .line 442
    .line 443
    move-result v7

    .line 444
    :cond_14
    const-string p0, "isConnectionExpensive"

    .line 445
    .line 446
    invoke-interface {v8, p0, v7}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 447
    .line 448
    .line 449
    :cond_15
    const-string p0, "details"

    .line 450
    .line 451
    invoke-interface {v0, p0, v8}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 452
    .line 453
    .line 454
    return-object v0

    .line 455
    :sswitch_data_0
    .sparse-switch
        -0x5499b029 -> :sswitch_2
        -0x36a22696 -> :sswitch_1
        0x37af15 -> :sswitch_0
    .end sparse-switch

    .line 456
    .line 457
    .line 458
    .line 459
    .line 460
    .line 461
    .line 462
    .line 463
    .line 464
    .line 465
    .line 466
    .line 467
    .line 468
    .line 469
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final c(IIZ)V
    .locals 5

    .line 1
    iget-object v0, p0, Lp50;->i:Ljava/lang/Boolean;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 6
    .line 7
    .line 8
    move-result p3

    .line 9
    :cond_0
    iget v0, p0, Lp50;->f:I

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    const/4 v2, 0x1

    .line 13
    if-eq p1, v0, :cond_1

    .line 14
    .line 15
    move v0, v2

    .line 16
    goto :goto_0

    .line 17
    :cond_1
    move v0, v1

    .line 18
    :goto_0
    iget v3, p0, Lp50;->g:I

    .line 19
    .line 20
    if-eq p2, v3, :cond_2

    .line 21
    .line 22
    move v3, v2

    .line 23
    goto :goto_1

    .line 24
    :cond_2
    move v3, v1

    .line 25
    :goto_1
    iget-boolean v4, p0, Lp50;->h:Z

    .line 26
    .line 27
    if-eq p3, v4, :cond_3

    .line 28
    .line 29
    move v1, v2

    .line 30
    :cond_3
    if-nez v0, :cond_4

    .line 31
    .line 32
    if-nez v3, :cond_4

    .line 33
    .line 34
    if-eqz v1, :cond_5

    .line 35
    .line 36
    :cond_4
    iput p1, p0, Lp50;->f:I

    .line 37
    .line 38
    iput p2, p0, Lp50;->g:I

    .line 39
    .line 40
    iput-boolean p3, p0, Lp50;->h:Z

    .line 41
    .line 42
    iget-boolean p1, p0, Lp50;->e:Z

    .line 43
    .line 44
    if-eqz p1, :cond_5

    .line 45
    .line 46
    iget-object p1, p0, Lp50;->d:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 47
    .line 48
    const-class p2, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 49
    .line 50
    invoke-virtual {p1, p2}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 51
    .line 52
    .line 53
    move-result-object p1

    .line 54
    check-cast p1, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 55
    .line 56
    const/4 p2, 0x0

    .line 57
    invoke-virtual {p0, p2}, Lp50;->a(Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    const-string p2, "netInfo.networkStatusDidChange"

    .line 62
    .line 63
    invoke-interface {p1, p2, p0}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 64
    .line 65
    .line 66
    :cond_5
    return-void
.end method
