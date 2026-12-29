.class public abstract Lf11;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:[Ljava/lang/String;

.field public static final b:Landroid/content/ComponentName;

.field public static final c:Lcc;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    const-string v0, "com.google.work"

    .line 2
    .line 3
    const-string v1, "cn.google"

    .line 4
    .line 5
    const-string v2, "com.google"

    .line 6
    .line 7
    filled-new-array {v2, v0, v1}, [Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    sput-object v0, Lf11;->a:[Ljava/lang/String;

    .line 12
    .line 13
    new-instance v0, Landroid/content/ComponentName;

    .line 14
    .line 15
    const-string v1, "com.google.android.gms"

    .line 16
    .line 17
    const-string v2, "com.google.android.gms.auth.GetToken"

    .line 18
    .line 19
    invoke-direct {v0, v1, v2}, Landroid/content/ComponentName;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    sput-object v0, Lf11;->b:Landroid/content/ComponentName;

    .line 23
    .line 24
    const-string v0, "GoogleAuthUtil"

    .line 25
    .line 26
    filled-new-array {v0}, [Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    new-instance v1, Lcc;

    .line 31
    .line 32
    const-string v2, "Auth"

    .line 33
    .line 34
    invoke-direct {v1, v2, v0}, Lcc;-><init>(Ljava/lang/String;[Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    sput-object v1, Lf11;->c:Lcc;

    .line 38
    .line 39
    return-void
.end method

.method public static a(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;)V
    .locals 8

    .line 1
    const-string v0, "Calling this from your main thread can lead to deadlock"

    .line 2
    .line 3
    invoke-static {v0}, Lmv3;->e(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    invoke-static {p0}, Lf11;->e(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 7
    .line 8
    .line 9
    new-instance v1, Landroid/os/Bundle;

    .line 10
    .line 11
    invoke-direct {v1}, Landroid/os/Bundle;-><init>()V

    .line 12
    .line 13
    .line 14
    invoke-static {p0, v1}, Lf11;->f(Lcom/facebook/react/bridge/ReactApplicationContext;Landroid/os/Bundle;)V

    .line 15
    .line 16
    .line 17
    invoke-static {p0}, Lxj3;->c(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 18
    .line 19
    .line 20
    sget-object v0, Lor3;->X:Lor3;

    .line 21
    .line 22
    iget-object v0, v0, Lor3;->W:Luk3;

    .line 23
    .line 24
    invoke-interface {v0}, Luk3;->zza()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    check-cast v0, Lsr3;

    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    sget-object v0, Lsr3;->b:Lxj3;

    .line 34
    .line 35
    invoke-virtual {v0}, Lxj3;->b()Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    check-cast v0, Ljava/lang/Boolean;

    .line 40
    .line 41
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    if-eqz v0, :cond_0

    .line 46
    .line 47
    invoke-static {p0}, Lf11;->h(Lcom/facebook/react/bridge/ReactApplicationContext;)Z

    .line 48
    .line 49
    .line 50
    move-result v0

    .line 51
    if-eqz v0, :cond_0

    .line 52
    .line 53
    new-instance v2, Lhg3;

    .line 54
    .line 55
    sget-object v5, Lhg3;->k:Lmj3;

    .line 56
    .line 57
    sget-object v7, Ly01;->c:Ly01;

    .line 58
    .line 59
    const/4 v4, 0x0

    .line 60
    sget-object v6, Lv6;->a:Lu6;

    .line 61
    .line 62
    move-object v3, p0

    .line 63
    invoke-direct/range {v2 .. v7}, Lz01;-><init>(Landroid/content/Context;Landroid/app/Activity;Lmj3;Lv6;Ly01;)V

    .line 64
    .line 65
    .line 66
    new-instance p0, Lii3;

    .line 67
    .line 68
    invoke-direct {p0}, Lii3;-><init>()V

    .line 69
    .line 70
    .line 71
    iput-object p1, p0, Lii3;->X:Ljava/lang/String;

    .line 72
    .line 73
    invoke-static {}, Lnv2;->b()Lnv2;

    .line 74
    .line 75
    .line 76
    move-result-object v0

    .line 77
    sget-object v4, Lij3;->c:Lrq0;

    .line 78
    .line 79
    filled-new-array {v4}, [Lrq0;

    .line 80
    .line 81
    .line 82
    move-result-object v4

    .line 83
    iput-object v4, v0, Lnv2;->a:[Lrq0;

    .line 84
    .line 85
    new-instance v4, Lsr2;

    .line 86
    .line 87
    const/16 v5, 0x9

    .line 88
    .line 89
    invoke-direct {v4, v2, p0, v5}, Lsr2;-><init>(Lz01;Lo0;B)V

    .line 90
    .line 91
    .line 92
    iput-object v4, v0, Lnv2;->d:Ljava/lang/Object;

    .line 93
    .line 94
    const/16 p0, 0x5e9

    .line 95
    .line 96
    iput-short p0, v0, Lnv2;->c:S

    .line 97
    .line 98
    invoke-virtual {v0}, Lnv2;->a()Lnv2;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    const/4 v0, 0x1

    .line 103
    invoke-virtual {v2, v0, p0}, Lz01;->c(ILnv2;)Lf24;

    .line 104
    .line 105
    .line 106
    move-result-object p0

    .line 107
    const-string v2, "clear token"

    .line 108
    .line 109
    :try_start_0
    invoke-static {p0, v2}, Lf11;->d(Lf24;Ljava/lang/String;)Ljava/lang/Object;
    :try_end_0
    .catch Lc7; {:try_start_0 .. :try_end_0} :catch_0

    .line 110
    .line 111
    .line 112
    return-void

    .line 113
    :catch_0
    move-exception v0

    .line 114
    move-object p0, v0

    .line 115
    invoke-static {p0}, Landroid/util/Log;->getStackTraceString(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 116
    .line 117
    .line 118
    move-result-object p0

    .line 119
    filled-new-array {v2, p0}, [Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    move-result-object p0

    .line 123
    const-string v0, "%s failed via GoogleAuthServiceClient, falling back to previous approach:\n%s"

    .line 124
    .line 125
    sget-object v2, Lf11;->c:Lcc;

    .line 126
    .line 127
    invoke-virtual {v2, v0, p0}, Lcc;->q(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 128
    .line 129
    .line 130
    goto :goto_0

    .line 131
    :cond_0
    move-object v3, p0

    .line 132
    :goto_0
    new-instance p0, Ltk2;

    .line 133
    .line 134
    const/16 v0, 0x10

    .line 135
    .line 136
    const/4 v2, 0x0

    .line 137
    invoke-direct {p0, p1, v1, v0, v2}, Ltk2;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 138
    .line 139
    .line 140
    sget-object p1, Lf11;->b:Landroid/content/ComponentName;

    .line 141
    .line 142
    invoke-static {v3, p1, p0}, Lf11;->c(Lcom/facebook/react/bridge/ReactApplicationContext;Landroid/content/ComponentName;Lbu3;)Ljava/lang/Object;

    .line 143
    .line 144
    .line 145
    return-void
.end method

.method public static b(Lcom/facebook/react/bridge/ReactApplicationContext;Landroid/os/Bundle;)Lcom/google/android/gms/auth/TokenData;
    .locals 16

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    const-class v1, Lcom/google/android/gms/auth/TokenData;

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Class;->getClassLoader()Ljava/lang/ClassLoader;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    invoke-virtual {v0, v1}, Landroid/os/Bundle;->setClassLoader(Ljava/lang/ClassLoader;)V

    .line 12
    .line 13
    .line 14
    :cond_0
    const-string v2, "tokenDetails"

    .line 15
    .line 16
    invoke-virtual {v0, v2}, Landroid/os/Bundle;->getBundle(Ljava/lang/String;)Landroid/os/Bundle;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    const/4 v3, 0x0

    .line 21
    if-nez v2, :cond_1

    .line 22
    .line 23
    move-object v1, v3

    .line 24
    goto :goto_0

    .line 25
    :cond_1
    if-eqz v1, :cond_2

    .line 26
    .line 27
    invoke-virtual {v2, v1}, Landroid/os/Bundle;->setClassLoader(Ljava/lang/ClassLoader;)V

    .line 28
    .line 29
    .line 30
    :cond_2
    const-string v1, "TokenData"

    .line 31
    .line 32
    invoke-virtual {v2, v1}, Landroid/os/Bundle;->getParcelable(Ljava/lang/String;)Landroid/os/Parcelable;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    check-cast v1, Lcom/google/android/gms/auth/TokenData;

    .line 37
    .line 38
    :goto_0
    if-eqz v1, :cond_3

    .line 39
    .line 40
    return-object v1

    .line 41
    :cond_3
    const-string v1, "Error"

    .line 42
    .line 43
    invoke-virtual {v0, v1}, Landroid/os/BaseBundle;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    const-string v2, "userRecoveryIntent"

    .line 48
    .line 49
    invoke-virtual {v0, v2}, Landroid/os/Bundle;->getParcelable(Ljava/lang/String;)Landroid/os/Parcelable;

    .line 50
    .line 51
    .line 52
    move-result-object v2

    .line 53
    check-cast v2, Landroid/content/Intent;

    .line 54
    .line 55
    const-string v4, "userRecoveryPendingIntent"

    .line 56
    .line 57
    invoke-virtual {v0, v4}, Landroid/os/Bundle;->getParcelable(Ljava/lang/String;)Landroid/os/Parcelable;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    check-cast v0, Landroid/app/PendingIntent;

    .line 62
    .line 63
    const/16 v4, 0x3d

    .line 64
    .line 65
    invoke-static {v4}, Lc70;->z(I)[I

    .line 66
    .line 67
    .line 68
    move-result-object v4

    .line 69
    array-length v5, v4

    .line 70
    const/4 v6, 0x0

    .line 71
    move v7, v6

    .line 72
    :goto_1
    const-string v8, "BAD_REQUEST"

    .line 73
    .line 74
    const-string v9, "INVALID_SCOPE"

    .line 75
    .line 76
    const-string v10, "RESTRICTED_CLIENT"

    .line 77
    .line 78
    const-string v11, "INVALID_AUDIENCE"

    .line 79
    .line 80
    const-string v12, "UNREGISTERED_ON_API_CONSOLE"

    .line 81
    .line 82
    const-string v13, "ALREADY_HAS_GMAIL"

    .line 83
    .line 84
    if-ge v7, v5, :cond_4

    .line 85
    .line 86
    aget v14, v4, v7

    .line 87
    .line 88
    packed-switch v14, :pswitch_data_0

    .line 89
    .line 90
    .line 91
    throw v3

    .line 92
    :pswitch_0
    const-string v15, "AppSuspended"

    .line 93
    .line 94
    goto/16 :goto_2

    .line 95
    .line 96
    :pswitch_1
    const-string v15, "AccountNotPresent"

    .line 97
    .line 98
    goto/16 :goto_2

    .line 99
    .line 100
    :pswitch_2
    const-string v15, "AuthBindingError"

    .line 101
    .line 102
    goto/16 :goto_2

    .line 103
    .line 104
    :pswitch_3
    const-string v15, "AuthSecurityError"

    .line 105
    .line 106
    goto/16 :goto_2

    .line 107
    .line 108
    :pswitch_4
    const-string v15, "ProfileUpgradeError"

    .line 109
    .line 110
    goto/16 :goto_2

    .line 111
    .line 112
    :pswitch_5
    const-string v15, "GPlusInterstitial"

    .line 113
    .line 114
    goto/16 :goto_2

    .line 115
    .line 116
    :pswitch_6
    const-string v15, "GPlusInvalidChar"

    .line 117
    .line 118
    goto/16 :goto_2

    .line 119
    .line 120
    :pswitch_7
    const-string v15, "GPlusNickname"

    .line 121
    .line 122
    goto/16 :goto_2

    .line 123
    .line 124
    :pswitch_8
    const-string v15, "GPlusOther"

    .line 125
    .line 126
    goto/16 :goto_2

    .line 127
    .line 128
    :pswitch_9
    const-string v15, "UsernameUnavailable"

    .line 129
    .line 130
    goto/16 :goto_2

    .line 131
    .line 132
    :pswitch_a
    const-string v15, "ServerError"

    .line 133
    .line 134
    goto/16 :goto_2

    .line 135
    .line 136
    :pswitch_b
    const-string v15, "RequestDenied"

    .line 137
    .line 138
    goto/16 :goto_2

    .line 139
    .line 140
    :pswitch_c
    const-string v15, "NoGmail"

    .line 141
    .line 142
    goto/16 :goto_2

    .line 143
    .line 144
    :pswitch_d
    const-string v15, "NotLoggedIn"

    .line 145
    .line 146
    goto/16 :goto_2

    .line 147
    .line 148
    :pswitch_e
    const-string v15, "LoginFail"

    .line 149
    .line 150
    goto/16 :goto_2

    .line 151
    .line 152
    :pswitch_f
    const-string v15, "ExistingUsername"

    .line 153
    .line 154
    goto/16 :goto_2

    .line 155
    .line 156
    :pswitch_10
    const-string v15, "DeletedGmail"

    .line 157
    .line 158
    goto/16 :goto_2

    .line 159
    .line 160
    :pswitch_11
    const-string v15, "BadUsername"

    .line 161
    .line 162
    goto/16 :goto_2

    .line 163
    .line 164
    :pswitch_12
    const-string v15, "BadRequest"

    .line 165
    .line 166
    goto/16 :goto_2

    .line 167
    .line 168
    :pswitch_13
    const-string v15, "WeakPassword"

    .line 169
    .line 170
    goto/16 :goto_2

    .line 171
    .line 172
    :pswitch_14
    move-object v15, v13

    .line 173
    goto/16 :goto_2

    .line 174
    .line 175
    :pswitch_15
    const-string v15, "DeviceManagementRequiredOrSyncDisabled"

    .line 176
    .line 177
    goto/16 :goto_2

    .line 178
    .line 179
    :pswitch_16
    const-string v15, "DeviceManagementRequired"

    .line 180
    .line 181
    goto/16 :goto_2

    .line 182
    .line 183
    :pswitch_17
    const-string v15, "DeviceManagementScreenlockRequired"

    .line 184
    .line 185
    goto/16 :goto_2

    .line 186
    .line 187
    :pswitch_18
    const-string v15, "DeviceManagementDeactivated"

    .line 188
    .line 189
    goto/16 :goto_2

    .line 190
    .line 191
    :pswitch_19
    const-string v15, "DeviceManagementStaleSyncRequired"

    .line 192
    .line 193
    goto/16 :goto_2

    .line 194
    .line 195
    :pswitch_1a
    const-string v15, "DeviceManagementAdminPendingApproval"

    .line 196
    .line 197
    goto/16 :goto_2

    .line 198
    .line 199
    :pswitch_1b
    const-string v15, "DeviceManagementAdminBlocked"

    .line 200
    .line 201
    goto/16 :goto_2

    .line 202
    .line 203
    :pswitch_1c
    const-string v15, "DeviceManagementSyncDisabled"

    .line 204
    .line 205
    goto/16 :goto_2

    .line 206
    .line 207
    :pswitch_1d
    const-string v15, "DeviceManagementInternalError"

    .line 208
    .line 209
    goto/16 :goto_2

    .line 210
    .line 211
    :pswitch_1e
    const-string v15, "ThirdPartyDeviceManagementRequired"

    .line 212
    .line 213
    goto/16 :goto_2

    .line 214
    .line 215
    :pswitch_1f
    move-object v15, v12

    .line 216
    goto/16 :goto_2

    .line 217
    .line 218
    :pswitch_20
    move-object v15, v11

    .line 219
    goto/16 :goto_2

    .line 220
    .line 221
    :pswitch_21
    move-object v15, v10

    .line 222
    goto/16 :goto_2

    .line 223
    .line 224
    :pswitch_22
    const-string v15, "PermissionDenied"

    .line 225
    .line 226
    goto/16 :goto_2

    .line 227
    .line 228
    :pswitch_23
    const-string v15, "UserCancel"

    .line 229
    .line 230
    goto :goto_2

    .line 231
    :pswitch_24
    move-object v15, v9

    .line 232
    goto :goto_2

    .line 233
    :pswitch_25
    const-string v15, "NeedRemoteConsent"

    .line 234
    .line 235
    goto :goto_2

    .line 236
    :pswitch_26
    const-string v15, "NeedPermission"

    .line 237
    .line 238
    goto :goto_2

    .line 239
    :pswitch_27
    const-string v15, "ChallengeRequired"

    .line 240
    .line 241
    goto :goto_2

    .line 242
    :pswitch_28
    const-string v15, "ServiceDisabled"

    .line 243
    .line 244
    goto :goto_2

    .line 245
    :pswitch_29
    const-string v15, "AccountDeleted"

    .line 246
    .line 247
    goto :goto_2

    .line 248
    :pswitch_2a
    const-string v15, "CaptchaRequired"

    .line 249
    .line 250
    goto :goto_2

    .line 251
    :pswitch_2b
    const-string v15, "AccountDisabled"

    .line 252
    .line 253
    goto :goto_2

    .line 254
    :pswitch_2c
    const-string v15, "TermsNotAgreed"

    .line 255
    .line 256
    goto :goto_2

    .line 257
    :pswitch_2d
    const-string v15, "NotVerified"

    .line 258
    .line 259
    goto :goto_2

    .line 260
    :pswitch_2e
    const-string v15, "Unknown"

    .line 261
    .line 262
    goto :goto_2

    .line 263
    :pswitch_2f
    const-string v15, "NeedsBrowser"

    .line 264
    .line 265
    goto :goto_2

    .line 266
    :pswitch_30
    const-string v15, "PostSignInFlowRequired"

    .line 267
    .line 268
    goto :goto_2

    .line 269
    :pswitch_31
    const-string v15, "InvalidSecondFactor"

    .line 270
    .line 271
    goto :goto_2

    .line 272
    :pswitch_32
    const-string v15, "EmptyConsumerPackageOrSig"

    .line 273
    .line 274
    goto :goto_2

    .line 275
    :pswitch_33
    move-object v15, v8

    .line 276
    goto :goto_2

    .line 277
    :pswitch_34
    const-string v15, "BadAuthentication"

    .line 278
    .line 279
    goto :goto_2

    .line 280
    :pswitch_35
    const-string v15, "IllegalArgument"

    .line 281
    .line 282
    goto :goto_2

    .line 283
    :pswitch_36
    const-string v15, "InternalError"

    .line 284
    .line 285
    goto :goto_2

    .line 286
    :pswitch_37
    const-string v15, "ServiceUnavailable"

    .line 287
    .line 288
    goto :goto_2

    .line 289
    :pswitch_38
    const-string v15, "NetworkError"

    .line 290
    .line 291
    goto :goto_2

    .line 292
    :pswitch_39
    const-string v15, "UNKNOWN_ERR"

    .line 293
    .line 294
    goto :goto_2

    .line 295
    :pswitch_3a
    const-string v15, "Ok"

    .line 296
    .line 297
    goto :goto_2

    .line 298
    :pswitch_3b
    const-string v15, "SocketTimeout"

    .line 299
    .line 300
    goto :goto_2

    .line 301
    :pswitch_3c
    const-string v15, "ClientLoginDisabled"

    .line 302
    .line 303
    :goto_2
    invoke-virtual {v15, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 304
    .line 305
    .line 306
    move-result v15

    .line 307
    if-nez v15, :cond_5

    .line 308
    .line 309
    add-int/lit8 v7, v7, 0x1

    .line 310
    .line 311
    goto/16 :goto_1

    .line 312
    .line 313
    :cond_4
    const/16 v14, 0xf

    .line 314
    .line 315
    :cond_5
    new-instance v4, Ljava/lang/StringBuilder;

    .line 316
    .line 317
    const-string v5, "[GoogleAuthUtil] error status:"

    .line 318
    .line 319
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 320
    .line 321
    .line 322
    packed-switch v14, :pswitch_data_1

    .line 323
    .line 324
    .line 325
    const-string v8, "null"

    .line 326
    .line 327
    goto/16 :goto_3

    .line 328
    .line 329
    :pswitch_3d
    const-string v8, "APP_SUSPENDED"

    .line 330
    .line 331
    goto/16 :goto_3

    .line 332
    .line 333
    :pswitch_3e
    const-string v8, "ACCOUNT_NOT_PRESENT"

    .line 334
    .line 335
    goto/16 :goto_3

    .line 336
    .line 337
    :pswitch_3f
    const-string v8, "AUTH_BINDING_ERROR"

    .line 338
    .line 339
    goto/16 :goto_3

    .line 340
    .line 341
    :pswitch_40
    const-string v8, "AUTH_SECURITY_ERROR"

    .line 342
    .line 343
    goto/16 :goto_3

    .line 344
    .line 345
    :pswitch_41
    const-string v8, "GPLUS_PROFILE_ERROR"

    .line 346
    .line 347
    goto/16 :goto_3

    .line 348
    .line 349
    :pswitch_42
    const-string v8, "GPLUS_INTERSTITIAL"

    .line 350
    .line 351
    goto/16 :goto_3

    .line 352
    .line 353
    :pswitch_43
    const-string v8, "GPLUS_INVALID_CHAR"

    .line 354
    .line 355
    goto/16 :goto_3

    .line 356
    .line 357
    :pswitch_44
    const-string v8, "GPLUS_NICKNAME"

    .line 358
    .line 359
    goto/16 :goto_3

    .line 360
    .line 361
    :pswitch_45
    const-string v8, "GPLUS_OTHER"

    .line 362
    .line 363
    goto/16 :goto_3

    .line 364
    .line 365
    :pswitch_46
    const-string v8, "USERNAME_UNAVAILABLE"

    .line 366
    .line 367
    goto/16 :goto_3

    .line 368
    .line 369
    :pswitch_47
    const-string v8, "SERVER_ERROR"

    .line 370
    .line 371
    goto/16 :goto_3

    .line 372
    .line 373
    :pswitch_48
    const-string v8, "REQUEST_DENIED"

    .line 374
    .line 375
    goto/16 :goto_3

    .line 376
    .line 377
    :pswitch_49
    const-string v8, "NO_GMAIL"

    .line 378
    .line 379
    goto/16 :goto_3

    .line 380
    .line 381
    :pswitch_4a
    const-string v8, "NOT_LOGGED_IN"

    .line 382
    .line 383
    goto/16 :goto_3

    .line 384
    .line 385
    :pswitch_4b
    const-string v8, "LOGIN_FAIL"

    .line 386
    .line 387
    goto/16 :goto_3

    .line 388
    .line 389
    :pswitch_4c
    const-string v8, "EXISTING_USERNAME"

    .line 390
    .line 391
    goto/16 :goto_3

    .line 392
    .line 393
    :pswitch_4d
    const-string v8, "DELETED_GMAIL"

    .line 394
    .line 395
    goto/16 :goto_3

    .line 396
    .line 397
    :pswitch_4e
    const-string v8, "BAD_USERNAME"

    .line 398
    .line 399
    goto/16 :goto_3

    .line 400
    .line 401
    :pswitch_4f
    const-string v8, "BAD_PASSWORD"

    .line 402
    .line 403
    goto/16 :goto_3

    .line 404
    .line 405
    :pswitch_50
    move-object v8, v13

    .line 406
    goto/16 :goto_3

    .line 407
    .line 408
    :pswitch_51
    const-string v8, "DEVICE_MANAGEMENT_REQUIRED"

    .line 409
    .line 410
    goto/16 :goto_3

    .line 411
    .line 412
    :pswitch_52
    const-string v8, "DM_REQUIRED"

    .line 413
    .line 414
    goto/16 :goto_3

    .line 415
    .line 416
    :pswitch_53
    const-string v8, "DM_SCREENLOCK_REQUIRED"

    .line 417
    .line 418
    goto/16 :goto_3

    .line 419
    .line 420
    :pswitch_54
    const-string v8, "DM_DEACTIVATED"

    .line 421
    .line 422
    goto/16 :goto_3

    .line 423
    .line 424
    :pswitch_55
    const-string v8, "DM_STALE_SYNC_REQUIRED"

    .line 425
    .line 426
    goto/16 :goto_3

    .line 427
    .line 428
    :pswitch_56
    const-string v8, "DM_ADMIN_PENDING_APPROVAL"

    .line 429
    .line 430
    goto/16 :goto_3

    .line 431
    .line 432
    :pswitch_57
    const-string v8, "DM_ADMIN_BLOCKED"

    .line 433
    .line 434
    goto/16 :goto_3

    .line 435
    .line 436
    :pswitch_58
    const-string v8, "DM_SYNC_DISABLED"

    .line 437
    .line 438
    goto/16 :goto_3

    .line 439
    .line 440
    :pswitch_59
    const-string v8, "DM_INTERNAL_ERROR"

    .line 441
    .line 442
    goto/16 :goto_3

    .line 443
    .line 444
    :pswitch_5a
    const-string v8, "THIRD_PARTY_DEVICE_MANAGEMENT_REQUIRED"

    .line 445
    .line 446
    goto/16 :goto_3

    .line 447
    .line 448
    :pswitch_5b
    move-object v8, v12

    .line 449
    goto/16 :goto_3

    .line 450
    .line 451
    :pswitch_5c
    move-object v8, v11

    .line 452
    goto/16 :goto_3

    .line 453
    .line 454
    :pswitch_5d
    move-object v8, v10

    .line 455
    goto/16 :goto_3

    .line 456
    .line 457
    :pswitch_5e
    const-string v8, "PERMISSION_DENIED"

    .line 458
    .line 459
    goto/16 :goto_3

    .line 460
    .line 461
    :pswitch_5f
    const-string v8, "USER_CANCEL"

    .line 462
    .line 463
    goto :goto_3

    .line 464
    :pswitch_60
    move-object v8, v9

    .line 465
    goto :goto_3

    .line 466
    :pswitch_61
    const-string v8, "NEED_REMOTE_CONSENT"

    .line 467
    .line 468
    goto :goto_3

    .line 469
    :pswitch_62
    const-string v8, "NEED_PERMISSION"

    .line 470
    .line 471
    goto :goto_3

    .line 472
    :pswitch_63
    const-string v8, "CHALLENGE_REQUIRED"

    .line 473
    .line 474
    goto :goto_3

    .line 475
    :pswitch_64
    const-string v8, "SERVICE_DISABLED"

    .line 476
    .line 477
    goto :goto_3

    .line 478
    :pswitch_65
    const-string v8, "ACCOUNT_DELETED"

    .line 479
    .line 480
    goto :goto_3

    .line 481
    :pswitch_66
    const-string v8, "CAPTCHA"

    .line 482
    .line 483
    goto :goto_3

    .line 484
    :pswitch_67
    const-string v8, "ACCOUNT_DISABLED"

    .line 485
    .line 486
    goto :goto_3

    .line 487
    :pswitch_68
    const-string v8, "TERMS_NOT_AGREED"

    .line 488
    .line 489
    goto :goto_3

    .line 490
    :pswitch_69
    const-string v8, "NOT_VERIFIED"

    .line 491
    .line 492
    goto :goto_3

    .line 493
    :pswitch_6a
    const-string v8, "UNKNOWN"

    .line 494
    .line 495
    goto :goto_3

    .line 496
    :pswitch_6b
    const-string v8, "NEEDS_BROWSER"

    .line 497
    .line 498
    goto :goto_3

    .line 499
    :pswitch_6c
    const-string v8, "NEEDS_POST_SIGN_IN_FLOW"

    .line 500
    .line 501
    goto :goto_3

    .line 502
    :pswitch_6d
    const-string v8, "NEEDS_2F"

    .line 503
    .line 504
    goto :goto_3

    .line 505
    :pswitch_6e
    const-string v8, "EMPTY_CONSUMER_PKG_OR_SIG"

    .line 506
    .line 507
    goto :goto_3

    .line 508
    :pswitch_6f
    const-string v8, "BAD_TOKEN_REQUEST"

    .line 509
    .line 510
    goto :goto_3

    .line 511
    :pswitch_70
    const-string v8, "BAD_AUTHENTICATION"

    .line 512
    .line 513
    goto :goto_3

    .line 514
    :pswitch_71
    const-string v8, "ILLEGAL_ARGUMENT"

    .line 515
    .line 516
    goto :goto_3

    .line 517
    :pswitch_72
    const-string v8, "INTNERNAL_ERROR"

    .line 518
    .line 519
    goto :goto_3

    .line 520
    :pswitch_73
    const-string v8, "SERVICE_UNAVAILABLE"

    .line 521
    .line 522
    goto :goto_3

    .line 523
    :pswitch_74
    const-string v8, "NETWORK_ERROR"

    .line 524
    .line 525
    goto :goto_3

    .line 526
    :pswitch_75
    const-string v8, "UNKNOWN_ERROR"

    .line 527
    .line 528
    goto :goto_3

    .line 529
    :pswitch_76
    const-string v8, "SUCCESS"

    .line 530
    .line 531
    goto :goto_3

    .line 532
    :pswitch_77
    const-string v8, "SOCKET_TIMEOUT"

    .line 533
    .line 534
    goto :goto_3

    .line 535
    :pswitch_78
    const-string v8, "CLIENT_LOGIN_DISABLED"

    .line 536
    .line 537
    :goto_3
    :pswitch_79
    invoke-virtual {v4, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 538
    .line 539
    .line 540
    const-string v5, " with method:getTokenWithDetails"

    .line 541
    .line 542
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 543
    .line 544
    .line 545
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 546
    .line 547
    .line 548
    move-result-object v4

    .line 549
    new-array v5, v6, [Ljava/lang/Object;

    .line 550
    .line 551
    sget-object v7, Lf11;->c:Lcc;

    .line 552
    .line 553
    invoke-virtual {v7, v4, v5}, Lcc;->q(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 554
    .line 555
    .line 556
    iget-object v4, v7, Lcc;->Y:Ljava/lang/Object;

    .line 557
    .line 558
    check-cast v4, Ljava/lang/String;

    .line 559
    .line 560
    const/16 v5, 0x9

    .line 561
    .line 562
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 563
    .line 564
    .line 565
    move-result v5

    .line 566
    if-nez v5, :cond_7

    .line 567
    .line 568
    const/16 v5, 0x13

    .line 569
    .line 570
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 571
    .line 572
    .line 573
    move-result v5

    .line 574
    if-nez v5, :cond_7

    .line 575
    .line 576
    const/16 v5, 0x17

    .line 577
    .line 578
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 579
    .line 580
    .line 581
    move-result v5

    .line 582
    if-nez v5, :cond_7

    .line 583
    .line 584
    const/16 v5, 0x18

    .line 585
    .line 586
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 587
    .line 588
    .line 589
    move-result v5

    .line 590
    if-nez v5, :cond_7

    .line 591
    .line 592
    const/16 v5, 0xe

    .line 593
    .line 594
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 595
    .line 596
    .line 597
    move-result v5

    .line 598
    if-nez v5, :cond_7

    .line 599
    .line 600
    const/16 v5, 0x1a

    .line 601
    .line 602
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 603
    .line 604
    .line 605
    move-result v5

    .line 606
    if-nez v5, :cond_7

    .line 607
    .line 608
    const/16 v5, 0x28

    .line 609
    .line 610
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 611
    .line 612
    .line 613
    move-result v5

    .line 614
    if-nez v5, :cond_7

    .line 615
    .line 616
    const/16 v5, 0x20

    .line 617
    .line 618
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 619
    .line 620
    .line 621
    move-result v5

    .line 622
    if-nez v5, :cond_7

    .line 623
    .line 624
    const/16 v5, 0x21

    .line 625
    .line 626
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 627
    .line 628
    .line 629
    move-result v5

    .line 630
    if-nez v5, :cond_7

    .line 631
    .line 632
    const/16 v5, 0x22

    .line 633
    .line 634
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 635
    .line 636
    .line 637
    move-result v5

    .line 638
    if-nez v5, :cond_7

    .line 639
    .line 640
    const/16 v5, 0x23

    .line 641
    .line 642
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 643
    .line 644
    .line 645
    move-result v5

    .line 646
    if-nez v5, :cond_7

    .line 647
    .line 648
    const/16 v5, 0x24

    .line 649
    .line 650
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 651
    .line 652
    .line 653
    move-result v5

    .line 654
    if-nez v5, :cond_7

    .line 655
    .line 656
    const/16 v5, 0x25

    .line 657
    .line 658
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 659
    .line 660
    .line 661
    move-result v5

    .line 662
    if-nez v5, :cond_7

    .line 663
    .line 664
    const/16 v5, 0x27

    .line 665
    .line 666
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 667
    .line 668
    .line 669
    move-result v5

    .line 670
    if-nez v5, :cond_7

    .line 671
    .line 672
    const/16 v5, 0x1f

    .line 673
    .line 674
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 675
    .line 676
    .line 677
    move-result v5

    .line 678
    if-nez v5, :cond_7

    .line 679
    .line 680
    const/16 v5, 0x26

    .line 681
    .line 682
    invoke-static {v5, v14}, Lc70;->a(II)Z

    .line 683
    .line 684
    .line 685
    move-result v5

    .line 686
    if-nez v5, :cond_7

    .line 687
    .line 688
    const/4 v0, 0x5

    .line 689
    invoke-static {v0, v14}, Lc70;->a(II)Z

    .line 690
    .line 691
    .line 692
    move-result v0

    .line 693
    if-nez v0, :cond_6

    .line 694
    .line 695
    const/4 v0, 0x6

    .line 696
    invoke-static {v0, v14}, Lc70;->a(II)Z

    .line 697
    .line 698
    .line 699
    move-result v0

    .line 700
    if-nez v0, :cond_6

    .line 701
    .line 702
    const/4 v0, 0x7

    .line 703
    invoke-static {v0, v14}, Lc70;->a(II)Z

    .line 704
    .line 705
    .line 706
    move-result v0

    .line 707
    if-nez v0, :cond_6

    .line 708
    .line 709
    const/16 v0, 0x3a

    .line 710
    .line 711
    invoke-static {v0, v14}, Lc70;->a(II)Z

    .line 712
    .line 713
    .line 714
    move-result v0

    .line 715
    if-nez v0, :cond_6

    .line 716
    .line 717
    const/16 v0, 0x3c

    .line 718
    .line 719
    invoke-static {v0, v14}, Lc70;->a(II)Z

    .line 720
    .line 721
    .line 722
    move-result v0

    .line 723
    if-nez v0, :cond_6

    .line 724
    .line 725
    new-instance v0, Ljr;

    .line 726
    .line 727
    const/4 v2, 0x4

    .line 728
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 729
    .line 730
    .line 731
    throw v0

    .line 732
    :cond_6
    invoke-static {v1}, Lkk;->r(Ljava/lang/String;)V

    .line 733
    .line 734
    .line 735
    return-object v3

    .line 736
    :cond_7
    invoke-static/range {p0 .. p0}, Lxj3;->c(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 737
    .line 738
    .line 739
    sget-object v3, Ljr3;->X:Ljr3;

    .line 740
    .line 741
    invoke-virtual {v3}, Ljr3;->a()Lmr3;

    .line 742
    .line 743
    .line 744
    move-result-object v3

    .line 745
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 746
    .line 747
    .line 748
    sget-object v3, Lmr3;->a:Lxj3;

    .line 749
    .line 750
    invoke-virtual {v3}, Lxj3;->b()Ljava/lang/Object;

    .line 751
    .line 752
    .line 753
    move-result-object v3

    .line 754
    check-cast v3, Ljava/lang/Boolean;

    .line 755
    .line 756
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 757
    .line 758
    .line 759
    move-result v3

    .line 760
    const/4 v5, 0x1

    .line 761
    if-eqz v3, :cond_b

    .line 762
    .line 763
    if-eqz v0, :cond_8

    .line 764
    .line 765
    if-eqz v2, :cond_8

    .line 766
    .line 767
    new-instance v0, Lcom/google/android/gms/auth/UserRecoverableAuthException;

    .line 768
    .line 769
    const/4 v3, 0x2

    .line 770
    invoke-direct {v0, v1, v2, v3}, Lcom/google/android/gms/auth/UserRecoverableAuthException;-><init>(Ljava/lang/String;Landroid/content/Intent;I)V

    .line 771
    .line 772
    .line 773
    throw v0

    .line 774
    :cond_8
    sget-object v3, La11;->c:Ljava/lang/Object;

    .line 775
    .line 776
    invoke-static/range {p0 .. p0}, Lj11;->b(Landroid/content/Context;)I

    .line 777
    .line 778
    .line 779
    move-result v3

    .line 780
    const v8, 0x7fffffff

    .line 781
    .line 782
    .line 783
    if-lt v3, v8, :cond_9

    .line 784
    .line 785
    if-nez v0, :cond_9

    .line 786
    .line 787
    const-string v0, "Recovery PendingIntent is missing on current Gms version: 2147483647 for method: getTokenWithDetails. It should always be present on or above Gms version 2147483647. This indicates a bug in Gms implementation."

    .line 788
    .line 789
    new-array v3, v6, [Ljava/lang/Object;

    .line 790
    .line 791
    invoke-virtual {v7, v0, v3}, Lcc;->c(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 792
    .line 793
    .line 794
    move-result-object v0

    .line 795
    invoke-static {v4, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 796
    .line 797
    .line 798
    :cond_9
    if-nez v2, :cond_a

    .line 799
    .line 800
    const-string v0, "no recovery Intent found with status="

    .line 801
    .line 802
    const-string v3, " for method=getTokenWithDetails. This shouldn\'t happen"

    .line 803
    .line 804
    invoke-static {v0, v1, v3}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 805
    .line 806
    .line 807
    move-result-object v0

    .line 808
    new-array v3, v6, [Ljava/lang/Object;

    .line 809
    .line 810
    invoke-virtual {v7, v0, v3}, Lcc;->c(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 811
    .line 812
    .line 813
    move-result-object v0

    .line 814
    invoke-static {v4, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 815
    .line 816
    .line 817
    :cond_a
    new-instance v0, Lcom/google/android/gms/auth/UserRecoverableAuthException;

    .line 818
    .line 819
    invoke-direct {v0, v1, v2, v5}, Lcom/google/android/gms/auth/UserRecoverableAuthException;-><init>(Ljava/lang/String;Landroid/content/Intent;I)V

    .line 820
    .line 821
    .line 822
    throw v0

    .line 823
    :cond_b
    new-instance v0, Lcom/google/android/gms/auth/UserRecoverableAuthException;

    .line 824
    .line 825
    invoke-direct {v0, v1, v2, v5}, Lcom/google/android/gms/auth/UserRecoverableAuthException;-><init>(Ljava/lang/String;Landroid/content/Intent;I)V

    .line 826
    .line 827
    .line 828
    throw v0

    .line 829
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_3c
        :pswitch_3b
        :pswitch_3a
        :pswitch_39
        :pswitch_38
        :pswitch_37
        :pswitch_36
        :pswitch_35
        :pswitch_34
        :pswitch_33
        :pswitch_32
        :pswitch_31
        :pswitch_30
        :pswitch_2f
        :pswitch_2e
        :pswitch_2d
        :pswitch_2c
        :pswitch_2b
        :pswitch_2a
        :pswitch_29
        :pswitch_28
        :pswitch_27
        :pswitch_26
        :pswitch_25
        :pswitch_24
        :pswitch_23
        :pswitch_22
        :pswitch_21
        :pswitch_20
        :pswitch_1f
        :pswitch_1e
        :pswitch_1d
        :pswitch_1c
        :pswitch_1b
        :pswitch_1a
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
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

    .line 830
    .line 831
    .line 832
    .line 833
    .line 834
    .line 835
    .line 836
    .line 837
    .line 838
    .line 839
    .line 840
    .line 841
    .line 842
    .line 843
    .line 844
    .line 845
    .line 846
    .line 847
    .line 848
    .line 849
    .line 850
    .line 851
    .line 852
    .line 853
    .line 854
    .line 855
    .line 856
    .line 857
    .line 858
    .line 859
    .line 860
    .line 861
    .line 862
    .line 863
    .line 864
    .line 865
    .line 866
    .line 867
    .line 868
    .line 869
    .line 870
    .line 871
    .line 872
    .line 873
    .line 874
    .line 875
    .line 876
    .line 877
    .line 878
    .line 879
    .line 880
    .line 881
    .line 882
    .line 883
    .line 884
    .line 885
    .line 886
    .line 887
    .line 888
    .line 889
    .line 890
    .line 891
    .line 892
    .line 893
    .line 894
    .line 895
    .line 896
    .line 897
    .line 898
    .line 899
    .line 900
    .line 901
    .line 902
    .line 903
    .line 904
    .line 905
    .line 906
    .line 907
    .line 908
    .line 909
    .line 910
    .line 911
    .line 912
    .line 913
    .line 914
    .line 915
    .line 916
    .line 917
    .line 918
    .line 919
    .line 920
    .line 921
    .line 922
    .line 923
    .line 924
    .line 925
    .line 926
    .line 927
    .line 928
    .line 929
    .line 930
    .line 931
    .line 932
    .line 933
    .line 934
    .line 935
    .line 936
    .line 937
    .line 938
    .line 939
    .line 940
    .line 941
    .line 942
    .line 943
    .line 944
    .line 945
    .line 946
    .line 947
    .line 948
    .line 949
    .line 950
    .line 951
    .line 952
    .line 953
    .line 954
    .line 955
    :pswitch_data_1
    .packed-switch 0x1
        :pswitch_78
        :pswitch_77
        :pswitch_76
        :pswitch_75
        :pswitch_74
        :pswitch_73
        :pswitch_72
        :pswitch_71
        :pswitch_70
        :pswitch_6f
        :pswitch_6e
        :pswitch_6d
        :pswitch_6c
        :pswitch_6b
        :pswitch_6a
        :pswitch_69
        :pswitch_68
        :pswitch_67
        :pswitch_66
        :pswitch_65
        :pswitch_64
        :pswitch_63
        :pswitch_62
        :pswitch_61
        :pswitch_60
        :pswitch_5f
        :pswitch_5e
        :pswitch_5d
        :pswitch_5c
        :pswitch_5b
        :pswitch_5a
        :pswitch_59
        :pswitch_58
        :pswitch_57
        :pswitch_56
        :pswitch_55
        :pswitch_54
        :pswitch_53
        :pswitch_52
        :pswitch_51
        :pswitch_50
        :pswitch_4f
        :pswitch_79
        :pswitch_4e
        :pswitch_4d
        :pswitch_4c
        :pswitch_4b
        :pswitch_4a
        :pswitch_49
        :pswitch_48
        :pswitch_47
        :pswitch_46
        :pswitch_45
        :pswitch_44
        :pswitch_43
        :pswitch_42
        :pswitch_41
        :pswitch_40
        :pswitch_3f
        :pswitch_3e
        :pswitch_3d
    .end packed-switch
.end method

.method public static c(Lcom/facebook/react/bridge/ReactApplicationContext;Landroid/content/ComponentName;Lbu3;)Ljava/lang/Object;
    .locals 4

    .line 1
    const-string v0, "Error on service connection."

    .line 2
    .line 3
    const-string v1, "GoogleAuthUtil"

    .line 4
    .line 5
    new-instance v2, Ltj;

    .line 6
    .line 7
    invoke-direct {v2}, Ltj;-><init>()V

    .line 8
    .line 9
    .line 10
    invoke-static {p0}, Lr14;->a(Landroid/content/Context;)Lr14;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    :try_start_0
    new-instance v3, Lsx3;

    .line 15
    .line 16
    invoke-direct {v3, p1}, Lsx3;-><init>(Landroid/content/ComponentName;)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0, v3, v2, v1}, Lr14;->b(Lsx3;Landroid/content/ServiceConnection;Ljava/lang/String;)Li50;

    .line 20
    .line 21
    .line 22
    move-result-object v3

    .line 23
    invoke-virtual {v3}, Li50;->b()Z

    .line 24
    .line 25
    .line 26
    move-result v3
    :try_end_0
    .catch Ljava/lang/SecurityException; {:try_start_0 .. :try_end_0} :catch_3

    .line 27
    if-eqz v3, :cond_0

    .line 28
    .line 29
    :try_start_1
    invoke-virtual {v2}, Ltj;->a()Landroid/os/IBinder;

    .line 30
    .line 31
    .line 32
    move-result-object v3

    .line 33
    invoke-interface {p2, v3}, Lbu3;->a(Landroid/os/IBinder;)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object p2
    :try_end_1
    .catch Ljava/util/concurrent/TimeoutException; {:try_start_1 .. :try_end_1} :catch_2
    .catch Landroid/os/RemoteException; {:try_start_1 .. :try_end_1} :catch_1
    .catch Ljava/lang/InterruptedException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 37
    new-instance v0, Lsx3;

    .line 38
    .line 39
    invoke-direct {v0, p1}, Lsx3;-><init>(Landroid/content/ComponentName;)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {p0, v0, v2}, Lr14;->c(Lsx3;Landroid/content/ServiceConnection;)V

    .line 43
    .line 44
    .line 45
    return-object p2

    .line 46
    :catch_0
    move-exception p2

    .line 47
    goto :goto_0

    .line 48
    :catch_1
    move-exception p2

    .line 49
    goto :goto_0

    .line 50
    :catch_2
    move-exception p2

    .line 51
    :goto_0
    :try_start_2
    invoke-static {v1, v0, p2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 52
    .line 53
    .line 54
    new-instance v1, Ljava/io/IOException;

    .line 55
    .line 56
    invoke-direct {v1, v0, p2}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 57
    .line 58
    .line 59
    throw v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 60
    :catchall_0
    move-exception p2

    .line 61
    new-instance v0, Lsx3;

    .line 62
    .line 63
    invoke-direct {v0, p1}, Lsx3;-><init>(Landroid/content/ComponentName;)V

    .line 64
    .line 65
    .line 66
    invoke-virtual {p0, v0, v2}, Lr14;->c(Lsx3;Landroid/content/ServiceConnection;)V

    .line 67
    .line 68
    .line 69
    throw p2

    .line 70
    :cond_0
    const-string p0, "Could not bind to service."

    .line 71
    .line 72
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    const/4 p0, 0x0

    .line 76
    return-object p0

    .line 77
    :catch_3
    move-exception p0

    .line 78
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object p1

    .line 82
    new-instance p2, Ljava/lang/StringBuilder;

    .line 83
    .line 84
    const-string v0, "SecurityException while bind to auth service: "

    .line 85
    .line 86
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 93
    .line 94
    .line 95
    move-result-object p1

    .line 96
    invoke-static {v1, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 97
    .line 98
    .line 99
    new-instance p1, Ljava/io/IOException;

    .line 100
    .line 101
    const-string p2, "SecurityException while binding to Auth service."

    .line 102
    .line 103
    invoke-direct {p1, p2, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 104
    .line 105
    .line 106
    throw p1
.end method

.method public static d(Lf24;Ljava/lang/String;)Ljava/lang/Object;
    .locals 4

    .line 1
    const-string v0, " to finish."

    .line 2
    .line 3
    sget-object v1, Lf11;->c:Lcc;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    :try_start_0
    invoke-static {p0}, Ljy3;->a(Ljv2;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p0
    :try_end_0
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/util/concurrent/CancellationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 10
    return-object p0

    .line 11
    :catch_0
    move-exception p0

    .line 12
    const-string v3, "Canceled while waiting for the task of "

    .line 13
    .line 14
    invoke-static {v3, p1, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    new-array v0, v2, [Ljava/lang/Object;

    .line 19
    .line 20
    invoke-virtual {v1, p1, v0}, Lcc;->q(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 21
    .line 22
    .line 23
    new-instance v0, Ljava/io/IOException;

    .line 24
    .line 25
    invoke-direct {v0, p1, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 26
    .line 27
    .line 28
    throw v0

    .line 29
    :catch_1
    move-exception p0

    .line 30
    const-string v3, "Interrupted while waiting for the task of "

    .line 31
    .line 32
    invoke-static {v3, p1, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    new-array v0, v2, [Ljava/lang/Object;

    .line 37
    .line 38
    invoke-virtual {v1, p1, v0}, Lcc;->q(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    new-instance v0, Ljava/io/IOException;

    .line 42
    .line 43
    invoke-direct {v0, p1, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 44
    .line 45
    .line 46
    throw v0

    .line 47
    :catch_2
    move-exception p0

    .line 48
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    instance-of v3, v0, Lc7;

    .line 53
    .line 54
    if-eqz v3, :cond_0

    .line 55
    .line 56
    check-cast v0, Lc7;

    .line 57
    .line 58
    throw v0

    .line 59
    :cond_0
    const-string v0, "Unable to get a result for "

    .line 60
    .line 61
    const-string v3, " due to ExecutionException."

    .line 62
    .line 63
    invoke-static {v0, p1, v3}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object p1

    .line 67
    new-array v0, v2, [Ljava/lang/Object;

    .line 68
    .line 69
    invoke-virtual {v1, p1, v0}, Lcc;->q(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    new-instance v0, Ljava/io/IOException;

    .line 73
    .line 74
    invoke-direct {v0, p1, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 75
    .line 76
    .line 77
    throw v0
.end method

.method public static e(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 3

    .line 1
    :try_start_0
    invoke-virtual {p0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-static {p0}, Lj11;->a(Landroid/content/Context;)V
    :try_end_0
    .catch Li11; {:try_start_0 .. :try_end_0} :catch_2
    .catch Lh11; {:try_start_0 .. :try_end_0} :catch_1
    .catch Lcom/google/android/gms/common/GooglePlayServicesIncorrectManifestValueException; {:try_start_0 .. :try_end_0} :catch_0

    .line 6
    .line 7
    .line 8
    return-void

    .line 9
    :catch_0
    move-exception p0

    .line 10
    goto :goto_0

    .line 11
    :catch_1
    move-exception p0

    .line 12
    :goto_0
    new-instance v0, Ljr;

    .line 13
    .line 14
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    const/4 v2, 0x4

    .line 19
    invoke-direct {v0, v1, p0, v2}, Ljr;-><init>(Ljava/lang/String;Ljava/lang/Throwable;B)V

    .line 20
    .line 21
    .line 22
    throw v0

    .line 23
    :catch_2
    move-exception p0

    .line 24
    new-instance v0, Lg11;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    new-instance v2, Landroid/content/Intent;

    .line 31
    .line 32
    iget-object p0, p0, Li11;->W:Landroid/content/Intent;

    .line 33
    .line 34
    invoke-direct {v2, p0}, Landroid/content/Intent;-><init>(Landroid/content/Intent;)V

    .line 35
    .line 36
    .line 37
    const/4 p0, 0x1

    .line 38
    invoke-direct {v0, v1, v2, p0}, Lcom/google/android/gms/auth/UserRecoverableAuthException;-><init>(Ljava/lang/String;Landroid/content/Intent;I)V

    .line 39
    .line 40
    .line 41
    throw v0
.end method

.method public static f(Lcom/facebook/react/bridge/ReactApplicationContext;Landroid/os/Bundle;)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Landroid/content/Context;->getApplicationInfo()Landroid/content/pm/ApplicationInfo;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    iget-object p0, p0, Landroid/content/pm/ApplicationInfo;->packageName:Ljava/lang/String;

    .line 6
    .line 7
    const-string v0, "clientPackageName"

    .line 8
    .line 9
    invoke-virtual {p1, v0, p0}, Landroid/os/BaseBundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    const-string v0, "androidPackageName"

    .line 13
    .line 14
    invoke-virtual {p1, v0}, Landroid/os/BaseBundle;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-static {v1}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-eqz v1, :cond_0

    .line 23
    .line 24
    invoke-virtual {p1, v0, p0}, Landroid/os/BaseBundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    :cond_0
    const-string p0, "service_connection_start_time_millis"

    .line 28
    .line 29
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 30
    .line 31
    .line 32
    move-result-wide v0

    .line 33
    invoke-virtual {p1, p0, v0, v1}, Landroid/os/BaseBundle;->putLong(Ljava/lang/String;J)V

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method public static g(Landroid/accounts/Account;)V
    .locals 3

    .line 1
    iget-object v0, p0, Landroid/accounts/Account;->name:Ljava/lang/String;

    .line 2
    .line 3
    invoke-static {v0}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_2

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    :goto_0
    const/4 v1, 0x3

    .line 11
    if-ge v0, v1, :cond_1

    .line 12
    .line 13
    sget-object v1, Lf11;->a:[Ljava/lang/String;

    .line 14
    .line 15
    aget-object v1, v1, v0

    .line 16
    .line 17
    iget-object v2, p0, Landroid/accounts/Account;->type:Ljava/lang/String;

    .line 18
    .line 19
    invoke-virtual {v1, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-eqz v1, :cond_0

    .line 24
    .line 25
    return-void

    .line 26
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_1
    const-string p0, "Account type not supported"

    .line 30
    .line 31
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    return-void

    .line 35
    :cond_2
    const-string p0, "Account name cannot be empty!"

    .line 36
    .line 37
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method public static h(Lcom/facebook/react/bridge/ReactApplicationContext;)Z
    .locals 2

    .line 1
    sget-object v0, La11;->d:La11;

    .line 2
    .line 3
    const v1, 0x1110e58

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0, p0, v1}, Lb11;->b(Landroid/content/Context;I)I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_1

    .line 11
    .line 12
    sget-object v0, Lor3;->X:Lor3;

    .line 13
    .line 14
    iget-object v0, v0, Lor3;->W:Luk3;

    .line 15
    .line 16
    invoke-interface {v0}, Luk3;->zza()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    check-cast v0, Lsr3;

    .line 21
    .line 22
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    sget-object v0, Lsr3;->a:Lxj3;

    .line 26
    .line 27
    invoke-virtual {v0}, Lxj3;->b()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    check-cast v0, Lhr3;

    .line 32
    .line 33
    invoke-virtual {v0}, Lhr3;->k()Lan3;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-virtual {p0}, Landroid/content/Context;->getApplicationInfo()Landroid/content/pm/ApplicationInfo;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    iget-object p0, p0, Landroid/content/pm/ApplicationInfo;->packageName:Ljava/lang/String;

    .line 42
    .line 43
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 48
    .line 49
    .line 50
    move-result v1

    .line 51
    if-eqz v1, :cond_2

    .line 52
    .line 53
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    check-cast v1, Ljava/lang/String;

    .line 58
    .line 59
    invoke-virtual {v1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    move-result v1

    .line 63
    if-eqz v1, :cond_0

    .line 64
    .line 65
    :cond_1
    const/4 p0, 0x0

    .line 66
    return p0

    .line 67
    :cond_2
    const/4 p0, 0x1

    .line 68
    return p0
.end method
