.class public final Lu82;
.super Landroid/os/AsyncTask;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:B

.field public final b:Ljava/lang/ref/WeakReference;


# direct methods
.method public constructor <init>(Lcom/reactnativegooglesignin/RNGoogleSigninModule;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lu82;->a:B

    .line 2
    .line 3
    packed-switch p2, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-direct {p0}, Landroid/os/AsyncTask;-><init>()V

    .line 7
    .line 8
    .line 9
    new-instance p2, Ljava/lang/ref/WeakReference;

    .line 10
    .line 11
    invoke-direct {p2, p1}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 12
    .line 13
    .line 14
    iput-object p2, p0, Lu82;->b:Ljava/lang/ref/WeakReference;

    .line 15
    .line 16
    return-void

    .line 17
    :pswitch_0
    invoke-direct {p0}, Landroid/os/AsyncTask;-><init>()V

    .line 18
    .line 19
    .line 20
    new-instance p2, Ljava/lang/ref/WeakReference;

    .line 21
    .line 22
    invoke-direct {p2, p1}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    iput-object p2, p0, Lu82;->b:Ljava/lang/ref/WeakReference;

    .line 26
    .line 27
    return-void

    .line 28
    nop

    .line 29
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_0
    .end packed-switch
.end method

.method public static a(Lcom/reactnativegooglesignin/RNGoogleSigninModule;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 10

    .line 1
    const-string v0, "user"

    .line 2
    .line 3
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const-string v1, "email"

    .line 8
    .line 9
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-static {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->access$000(Lcom/reactnativegooglesignin/RNGoogleSigninModule;)Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    new-instance p0, Landroid/accounts/Account;

    .line 18
    .line 19
    const-string v1, "com.google"

    .line 20
    .line 21
    invoke-direct {p0, v0, v1}, Landroid/accounts/Account;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    const-string v0, "scopes"

    .line 25
    .line 26
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    new-instance v1, Ljava/lang/StringBuilder;

    .line 31
    .line 32
    const-string v3, "oauth2:"

    .line 33
    .line 34
    invoke-direct {v1, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    const/4 v7, 0x0

    .line 38
    move v3, v7

    .line 39
    :goto_0
    invoke-interface {v0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 40
    .line 41
    .line 42
    move-result v4

    .line 43
    if-ge v3, v4, :cond_0

    .line 44
    .line 45
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v4

    .line 49
    invoke-virtual {v1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    const-string v4, " "

    .line 53
    .line 54
    invoke-virtual {v1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    add-int/lit8 v3, v3, 0x1

    .line 58
    .line 59
    goto :goto_0

    .line 60
    :cond_0
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    invoke-virtual {v0}, Ljava/lang/String;->trim()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v8

    .line 68
    sget-object v0, Lf11;->a:[Ljava/lang/String;

    .line 69
    .line 70
    new-instance v0, Landroid/os/Bundle;

    .line 71
    .line 72
    invoke-direct {v0}, Landroid/os/Bundle;-><init>()V

    .line 73
    .line 74
    .line 75
    invoke-static {p0}, Lf11;->g(Landroid/accounts/Account;)V

    .line 76
    .line 77
    .line 78
    const-string v1, "Calling this from your main thread can lead to deadlock"

    .line 79
    .line 80
    invoke-static {v1}, Lmv3;->e(Ljava/lang/String;)V

    .line 81
    .line 82
    .line 83
    const-string v1, "Scope cannot be empty or null."

    .line 84
    .line 85
    invoke-static {v8, v1}, Lmv3;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    invoke-static {p0}, Lf11;->g(Landroid/accounts/Account;)V

    .line 89
    .line 90
    .line 91
    invoke-static {v2}, Lf11;->e(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 92
    .line 93
    .line 94
    new-instance v9, Landroid/os/Bundle;

    .line 95
    .line 96
    invoke-direct {v9, v0}, Landroid/os/Bundle;-><init>(Landroid/os/Bundle;)V

    .line 97
    .line 98
    .line 99
    invoke-static {v2, v9}, Lf11;->f(Lcom/facebook/react/bridge/ReactApplicationContext;Landroid/os/Bundle;)V

    .line 100
    .line 101
    .line 102
    invoke-static {v2}, Lxj3;->c(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 103
    .line 104
    .line 105
    sget-object v0, Lor3;->X:Lor3;

    .line 106
    .line 107
    iget-object v0, v0, Lor3;->W:Luk3;

    .line 108
    .line 109
    invoke-interface {v0}, Luk3;->zza()Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object v0

    .line 113
    check-cast v0, Lsr3;

    .line 114
    .line 115
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 116
    .line 117
    .line 118
    sget-object v0, Lsr3;->b:Lxj3;

    .line 119
    .line 120
    invoke-virtual {v0}, Lxj3;->b()Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object v0

    .line 124
    check-cast v0, Ljava/lang/Boolean;

    .line 125
    .line 126
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 127
    .line 128
    .line 129
    move-result v0

    .line 130
    if-eqz v0, :cond_2

    .line 131
    .line 132
    invoke-static {v2}, Lf11;->h(Lcom/facebook/react/bridge/ReactApplicationContext;)Z

    .line 133
    .line 134
    .line 135
    move-result v0

    .line 136
    if-eqz v0, :cond_2

    .line 137
    .line 138
    new-instance v1, Lhg3;

    .line 139
    .line 140
    sget-object v4, Lhg3;->k:Lmj3;

    .line 141
    .line 142
    sget-object v6, Ly01;->c:Ly01;

    .line 143
    .line 144
    const/4 v3, 0x0

    .line 145
    sget-object v5, Lv6;->a:Lu6;

    .line 146
    .line 147
    invoke-direct/range {v1 .. v6}, Lz01;-><init>(Landroid/content/Context;Landroid/app/Activity;Lmj3;Lv6;Ly01;)V

    .line 148
    .line 149
    .line 150
    const-string v0, "Scope cannot be null!"

    .line 151
    .line 152
    invoke-static {v8, v0}, Lmv3;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 153
    .line 154
    .line 155
    invoke-static {}, Lnv2;->b()Lnv2;

    .line 156
    .line 157
    .line 158
    move-result-object v0

    .line 159
    sget-object v3, Lij3;->c:Lrq0;

    .line 160
    .line 161
    filled-new-array {v3}, [Lrq0;

    .line 162
    .line 163
    .line 164
    move-result-object v3

    .line 165
    iput-object v3, v0, Lnv2;->a:[Lrq0;

    .line 166
    .line 167
    new-instance v3, Lhi2;

    .line 168
    .line 169
    invoke-direct {v3, v1, p0, v8, v9}, Lhi2;-><init>(Lhg3;Landroid/accounts/Account;Ljava/lang/String;Landroid/os/Bundle;)V

    .line 170
    .line 171
    .line 172
    iput-object v3, v0, Lnv2;->d:Ljava/lang/Object;

    .line 173
    .line 174
    const/16 v3, 0x5e8

    .line 175
    .line 176
    iput-short v3, v0, Lnv2;->c:S

    .line 177
    .line 178
    invoke-virtual {v0}, Lnv2;->a()Lnv2;

    .line 179
    .line 180
    .line 181
    move-result-object v0

    .line 182
    const/4 v3, 0x1

    .line 183
    invoke-virtual {v1, v3, v0}, Lz01;->c(ILnv2;)Lf24;

    .line 184
    .line 185
    .line 186
    move-result-object v0

    .line 187
    const-string v1, "token retrieval"

    .line 188
    .line 189
    :try_start_0
    invoke-static {v0, v1}, Lf11;->d(Lf24;Ljava/lang/String;)Ljava/lang/Object;

    .line 190
    .line 191
    .line 192
    move-result-object v0

    .line 193
    check-cast v0, Landroid/os/Bundle;

    .line 194
    .line 195
    if-eqz v0, :cond_1

    .line 196
    .line 197
    invoke-static {v2, v0}, Lf11;->b(Lcom/facebook/react/bridge/ReactApplicationContext;Landroid/os/Bundle;)Lcom/google/android/gms/auth/TokenData;

    .line 198
    .line 199
    .line 200
    move-result-object p0

    .line 201
    goto :goto_1

    .line 202
    :cond_1
    sget-object v0, Lf11;->c:Lcc;

    .line 203
    .line 204
    const-string v3, "Service call returned null."

    .line 205
    .line 206
    new-array v4, v7, [Ljava/lang/Object;

    .line 207
    .line 208
    invoke-virtual {v0, v3, v4}, Lcc;->q(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 209
    .line 210
    .line 211
    new-instance v0, Ljava/io/IOException;

    .line 212
    .line 213
    const-string v3, "Service unavailable."

    .line 214
    .line 215
    invoke-direct {v0, v3}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 216
    .line 217
    .line 218
    throw v0
    :try_end_0
    .catch Lc7; {:try_start_0 .. :try_end_0} :catch_0

    .line 219
    :catch_0
    move-exception v0

    .line 220
    sget-object v3, Lf11;->c:Lcc;

    .line 221
    .line 222
    invoke-static {v0}, Landroid/util/Log;->getStackTraceString(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 223
    .line 224
    .line 225
    move-result-object v0

    .line 226
    filled-new-array {v1, v0}, [Ljava/lang/Object;

    .line 227
    .line 228
    .line 229
    move-result-object v0

    .line 230
    const-string v1, "%s failed via GoogleAuthServiceClient, falling back to previous approach:\n%s"

    .line 231
    .line 232
    invoke-virtual {v3, v1, v0}, Lcc;->q(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 233
    .line 234
    .line 235
    :cond_2
    new-instance v0, Lpe;

    .line 236
    .line 237
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 238
    .line 239
    .line 240
    iput-object p0, v0, Lpe;->X:Ljava/lang/Object;

    .line 241
    .line 242
    iput-object v8, v0, Lpe;->W:Ljava/lang/Object;

    .line 243
    .line 244
    iput-object v9, v0, Lpe;->Y:Ljava/lang/Object;

    .line 245
    .line 246
    iput-object v2, v0, Lpe;->Z:Ljava/lang/Object;

    .line 247
    .line 248
    sget-object p0, Lf11;->b:Landroid/content/ComponentName;

    .line 249
    .line 250
    invoke-static {v2, p0, v0}, Lf11;->c(Lcom/facebook/react/bridge/ReactApplicationContext;Landroid/content/ComponentName;Lbu3;)Ljava/lang/Object;

    .line 251
    .line 252
    .line 253
    move-result-object p0

    .line 254
    check-cast p0, Lcom/google/android/gms/auth/TokenData;

    .line 255
    .line 256
    :goto_1
    iget-object p0, p0, Lcom/google/android/gms/auth/TokenData;->X:Ljava/lang/String;

    .line 257
    .line 258
    const-string v0, "accessToken"

    .line 259
    .line 260
    invoke-interface {p1, v0, p0}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 261
    .line 262
    .line 263
    return-void
.end method


# virtual methods
.method public final doInBackground([Ljava/lang/Object;)Ljava/lang/Object;
    .locals 7

    .line 1
    iget-byte v0, p0, Lu82;->a:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iget-object p0, p0, Lu82;->b:Ljava/lang/ref/WeakReference;

    .line 5
    .line 6
    const/4 v2, 0x0

    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p1, [Ljava/lang/String;

    .line 11
    .line 12
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lcom/reactnativegooglesignin/RNGoogleSigninModule;

    .line 17
    .line 18
    if-eqz p0, :cond_0

    .line 19
    .line 20
    invoke-virtual {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->getTokenClearingPromiseWrapper()Lx62;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    :try_start_0
    invoke-static {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->access$200(Lcom/reactnativegooglesignin/RNGoogleSigninModule;)Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    aget-object p1, p1, v1

    .line 29
    .line 30
    invoke-static {p0, p1}, Lf11;->a(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {v0, v2}, Lx62;->b(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 34
    .line 35
    .line 36
    goto :goto_0

    .line 37
    :catch_0
    move-exception p0

    .line 38
    invoke-virtual {v0, p0}, Lx62;->a(Ljava/lang/Exception;)V

    .line 39
    .line 40
    .line 41
    :cond_0
    :goto_0
    return-object v2

    .line 42
    :pswitch_0
    check-cast p1, [Lcom/facebook/react/bridge/WritableMap;

    .line 43
    .line 44
    aget-object v0, p1, v1

    .line 45
    .line 46
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    check-cast p0, Lcom/reactnativegooglesignin/RNGoogleSigninModule;

    .line 51
    .line 52
    if-eqz p0, :cond_a

    .line 53
    .line 54
    :try_start_1
    invoke-static {p0, v0}, Lu82;->a(Lcom/reactnativegooglesignin/RNGoogleSigninModule;Lcom/facebook/react/bridge/WritableMap;)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->getTokenRetrievalPromiseWrapper()Lx62;

    .line 58
    .line 59
    .line 60
    move-result-object v1

    .line 61
    invoke-virtual {v1, v0}, Lx62;->b(Ljava/lang/Object;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 62
    .line 63
    .line 64
    goto/16 :goto_4

    .line 65
    .line 66
    :catch_1
    move-exception v1

    .line 67
    array-length v3, p1

    .line 68
    const/4 v4, 0x1

    .line 69
    const/4 v5, 0x2

    .line 70
    if-lt v3, v5, :cond_1

    .line 71
    .line 72
    aget-object p1, p1, v4

    .line 73
    .line 74
    goto :goto_1

    .line 75
    :cond_1
    move-object p1, v2

    .line 76
    :goto_1
    instance-of v3, v1, Lcom/google/android/gms/auth/UserRecoverableAuthException;

    .line 77
    .line 78
    if-eqz v3, :cond_9

    .line 79
    .line 80
    if-eqz p1, :cond_8

    .line 81
    .line 82
    const-string v3, "SHOULD_RECOVER"

    .line 83
    .line 84
    invoke-interface {p1, v3}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 85
    .line 86
    .line 87
    move-result v6

    .line 88
    if-eqz v6, :cond_8

    .line 89
    .line 90
    invoke-interface {p1, v3}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 91
    .line 92
    .line 93
    move-result p1

    .line 94
    if-eqz p1, :cond_8

    .line 95
    .line 96
    invoke-static {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->access$100(Lcom/reactnativegooglesignin/RNGoogleSigninModule;)Landroid/app/Activity;

    .line 97
    .line 98
    .line 99
    move-result-object p1

    .line 100
    if-nez p1, :cond_3

    .line 101
    .line 102
    invoke-static {p0, v2}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->h(Lcom/reactnativegooglesignin/RNGoogleSigninModule;Lv12;)V

    .line 103
    .line 104
    .line 105
    invoke-virtual {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->getTokenRetrievalPromiseWrapper()Lx62;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    new-instance p1, Ljava/lang/StringBuilder;

    .line 110
    .line 111
    const-string v0, "Cannot attempt recovery auth because app is not in foreground. "

    .line 112
    .line 113
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 114
    .line 115
    .line 116
    invoke-virtual {v1}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v0

    .line 120
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 121
    .line 122
    .line 123
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 124
    .line 125
    .line 126
    move-result-object p1

    .line 127
    iget-object v0, p0, Lx62;->b:Ljava/lang/String;

    .line 128
    .line 129
    iget-object v1, p0, Lx62;->a:Lcom/facebook/react/bridge/Promise;

    .line 130
    .line 131
    if-nez v1, :cond_2

    .line 132
    .line 133
    const-string p0, "RNGoogleSignin"

    .line 134
    .line 135
    const-string p1, "cannot reject promise because it\'s null"

    .line 136
    .line 137
    invoke-static {p0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 138
    .line 139
    .line 140
    goto :goto_4

    .line 141
    :cond_2
    iput-object v2, p0, Lx62;->b:Ljava/lang/String;

    .line 142
    .line 143
    iput-object v2, p0, Lx62;->a:Lcom/facebook/react/bridge/Promise;

    .line 144
    .line 145
    invoke-interface {v1, v0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 146
    .line 147
    .line 148
    goto :goto_4

    .line 149
    :cond_3
    new-instance v3, Lv12;

    .line 150
    .line 151
    invoke-direct {v3, v0}, Lv12;-><init>(Lcom/facebook/react/bridge/WritableMap;)V

    .line 152
    .line 153
    .line 154
    invoke-static {p0, v3}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->h(Lcom/reactnativegooglesignin/RNGoogleSigninModule;Lv12;)V

    .line 155
    .line 156
    .line 157
    check-cast v1, Lcom/google/android/gms/auth/UserRecoverableAuthException;

    .line 158
    .line 159
    iget-object p0, v1, Lcom/google/android/gms/auth/UserRecoverableAuthException;->Y:Landroid/content/Intent;

    .line 160
    .line 161
    if-nez p0, :cond_7

    .line 162
    .line 163
    iget p0, v1, Lcom/google/android/gms/auth/UserRecoverableAuthException;->Z:I

    .line 164
    .line 165
    invoke-static {p0}, Lc70;->w(I)I

    .line 166
    .line 167
    .line 168
    move-result p0

    .line 169
    const-string v0, "Auth"

    .line 170
    .line 171
    if-eqz p0, :cond_5

    .line 172
    .line 173
    if-eq p0, v4, :cond_4

    .line 174
    .line 175
    if-ne p0, v5, :cond_6

    .line 176
    .line 177
    const-string p0, "this instantiation of UserRecoverableAuthException doesn\'t support an Intent."

    .line 178
    .line 179
    invoke-static {v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 180
    .line 181
    .line 182
    goto :goto_2

    .line 183
    :cond_4
    const-string p0, "This shouldn\'t happen. Gms API throwing this exception should support the recovery Intent."

    .line 184
    .line 185
    invoke-static {v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 186
    .line 187
    .line 188
    goto :goto_2

    .line 189
    :cond_5
    const-string p0, "Make sure that an intent was provided to class instantiation."

    .line 190
    .line 191
    invoke-static {v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 192
    .line 193
    .line 194
    :cond_6
    :goto_2
    move-object v0, v2

    .line 195
    goto :goto_3

    .line 196
    :cond_7
    new-instance v0, Landroid/content/Intent;

    .line 197
    .line 198
    invoke-direct {v0, p0}, Landroid/content/Intent;-><init>(Landroid/content/Intent;)V

    .line 199
    .line 200
    .line 201
    :goto_3
    const p0, 0xd02e

    .line 202
    .line 203
    .line 204
    invoke-virtual {p1, v0, p0}, Landroid/app/Activity;->startActivityForResult(Landroid/content/Intent;I)V

    .line 205
    .line 206
    .line 207
    goto :goto_4

    .line 208
    :cond_8
    invoke-virtual {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->getTokenRetrievalPromiseWrapper()Lx62;

    .line 209
    .line 210
    .line 211
    move-result-object p0

    .line 212
    invoke-virtual {p0, v1}, Lx62;->a(Ljava/lang/Exception;)V

    .line 213
    .line 214
    .line 215
    goto :goto_4

    .line 216
    :cond_9
    invoke-virtual {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->getTokenRetrievalPromiseWrapper()Lx62;

    .line 217
    .line 218
    .line 219
    move-result-object p0

    .line 220
    invoke-virtual {p0, v1}, Lx62;->a(Ljava/lang/Exception;)V

    .line 221
    .line 222
    .line 223
    :cond_a
    :goto_4
    return-object v2

    .line 224
    nop

    .line 225
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
