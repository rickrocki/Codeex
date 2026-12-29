.class final Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/oblador/keychain/KeychainModule;->getGenericPassword(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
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
    c = "com.oblador.keychain.KeychainModule$getGenericPassword$1"
    f = "KeychainModule.kt"
    l = {
        0x33d,
        0x112
    }
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $alias:Ljava/lang/String;

.field final synthetic $options:Lcom/facebook/react/bridge/ReadableMap;

.field final synthetic $promise:Lcom/facebook/react/bridge/Promise;

.field L$0:Ljava/lang/Object;

.field L$1:Ljava/lang/Object;

.field L$2:Ljava/lang/Object;

.field L$3:Ljava/lang/Object;

.field L$4:Ljava/lang/Object;

.field L$5:Ljava/lang/Object;

.field L$6:Ljava/lang/Object;

.field L$7:Ljava/lang/Object;

.field label:I

.field final synthetic this$0:Lcom/oblador/keychain/KeychainModule;


# direct methods
.method public constructor <init>(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;Lcom/facebook/react/bridge/ReadableMap;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/oblador/keychain/KeychainModule;",
            "Ljava/lang/String;",
            "Lcom/facebook/react/bridge/Promise;",
            "Lcom/facebook/react/bridge/ReadableMap;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->$alias:Ljava/lang/String;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 6
    .line 7
    iput-object p4, p0, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->$options:Lcom/facebook/react/bridge/ReadableMap;

    .line 8
    .line 9
    const/4 p1, 0x2

    .line 10
    invoke-direct {p0, p1, p5}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 6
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
    new-instance v0, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->$alias:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->$options:Lcom/facebook/react/bridge/ReadableMap;

    .line 10
    .line 11
    move-object v5, p2

    .line 12
    invoke-direct/range {v0 .. v5}, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;-><init>(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;Lcom/facebook/react/bridge/ReadableMap;Lq60;)V

    .line 13
    .line 14
    .line 15
    return-object v0
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lp70;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->invoke(Lp70;Lq60;)Ljava/lang/Object;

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
    invoke-virtual {p0, p1, p2}, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 18

    .line 1
    move-object/from16 v5, p0

    .line 2
    .line 3
    const-string v0, "Unknown cipher storage: "

    .line 4
    .line 5
    const-string v1, "No entry found for service: "

    .line 6
    .line 7
    iget v2, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->label:I

    .line 8
    .line 9
    sget-object v6, Ln13;->a:Ln13;

    .line 10
    .line 11
    const/4 v3, 0x2

    .line 12
    const/4 v4, 0x1

    .line 13
    const-string v7, "RNKeychainManager"

    .line 14
    .line 15
    const/4 v8, 0x0

    .line 16
    sget-object v9, Lq70;->W:Lq70;

    .line 17
    .line 18
    if-eqz v2, :cond_2

    .line 19
    .line 20
    if-eq v2, v4, :cond_1

    .line 21
    .line 22
    if-ne v2, v3, :cond_0

    .line 23
    .line 24
    iget-object v0, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$7:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast v0, Lsi;

    .line 27
    .line 28
    iget-object v0, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$6:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast v0, Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 31
    .line 32
    iget-object v1, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$5:Ljava/lang/Object;

    .line 33
    .line 34
    check-cast v1, Ljava/lang/Integer;

    .line 35
    .line 36
    iget-object v1, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$4:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast v1, Ljava/lang/String;

    .line 39
    .line 40
    iget-object v1, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$3:Ljava/lang/Object;

    .line 41
    .line 42
    check-cast v1, Lcom/oblador/keychain/PrefsStorageBase$ResultSet;

    .line 43
    .line 44
    iget-object v1, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$2:Ljava/lang/Object;

    .line 45
    .line 46
    check-cast v1, Lcom/facebook/react/bridge/Promise;

    .line 47
    .line 48
    iget-object v2, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$1:Ljava/lang/Object;

    .line 49
    .line 50
    check-cast v2, Ljava/lang/String;

    .line 51
    .line 52
    iget-object v3, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$0:Ljava/lang/Object;

    .line 53
    .line 54
    check-cast v3, Lhu1;

    .line 55
    .line 56
    :try_start_0
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Lcom/oblador/keychain/exceptions/KeyStoreAccessException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Lcom/oblador/keychain/exceptions/KeychainException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 57
    .line 58
    .line 59
    move-object v10, v3

    .line 60
    move-object/from16 v16, v6

    .line 61
    .line 62
    move-object v3, v2

    .line 63
    move-object v2, v0

    .line 64
    move-object/from16 v0, p1

    .line 65
    .line 66
    goto/16 :goto_1

    .line 67
    .line 68
    :catchall_0
    move-exception v0

    .line 69
    move-object/from16 v16, v6

    .line 70
    .line 71
    goto/16 :goto_6

    .line 72
    .line 73
    :catch_0
    move-exception v0

    .line 74
    move-object/from16 v16, v6

    .line 75
    .line 76
    goto/16 :goto_7

    .line 77
    .line 78
    :catch_1
    move-exception v0

    .line 79
    move-object/from16 v16, v6

    .line 80
    .line 81
    goto/16 :goto_8

    .line 82
    .line 83
    :cond_0
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 84
    .line 85
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    return-object v8

    .line 89
    :cond_1
    iget-object v2, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$4:Ljava/lang/Object;

    .line 90
    .line 91
    check-cast v2, Lcom/facebook/react/bridge/ReadableMap;

    .line 92
    .line 93
    iget-object v4, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$3:Ljava/lang/Object;

    .line 94
    .line 95
    check-cast v4, Lcom/facebook/react/bridge/Promise;

    .line 96
    .line 97
    iget-object v10, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$2:Ljava/lang/Object;

    .line 98
    .line 99
    check-cast v10, Ljava/lang/String;

    .line 100
    .line 101
    iget-object v11, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$1:Ljava/lang/Object;

    .line 102
    .line 103
    check-cast v11, Lcom/oblador/keychain/KeychainModule;

    .line 104
    .line 105
    iget-object v12, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$0:Ljava/lang/Object;

    .line 106
    .line 107
    check-cast v12, Lhu1;

    .line 108
    .line 109
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 110
    .line 111
    .line 112
    move-object/from16 v17, v12

    .line 113
    .line 114
    move-object v12, v4

    .line 115
    move-object v4, v10

    .line 116
    move-object/from16 v10, v17

    .line 117
    .line 118
    goto :goto_0

    .line 119
    :cond_2
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 120
    .line 121
    .line 122
    iget-object v2, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 123
    .line 124
    invoke-static {v2}, Lcom/oblador/keychain/KeychainModule;->access$getMutex$p(Lcom/oblador/keychain/KeychainModule;)Lhu1;

    .line 125
    .line 126
    .line 127
    move-result-object v2

    .line 128
    iget-object v11, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 129
    .line 130
    iget-object v10, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->$alias:Ljava/lang/String;

    .line 131
    .line 132
    iget-object v12, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 133
    .line 134
    iget-object v13, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->$options:Lcom/facebook/react/bridge/ReadableMap;

    .line 135
    .line 136
    iput-object v2, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$0:Ljava/lang/Object;

    .line 137
    .line 138
    iput-object v11, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$1:Ljava/lang/Object;

    .line 139
    .line 140
    iput-object v10, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$2:Ljava/lang/Object;

    .line 141
    .line 142
    iput-object v12, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$3:Ljava/lang/Object;

    .line 143
    .line 144
    iput-object v13, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$4:Ljava/lang/Object;

    .line 145
    .line 146
    iput v4, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->label:I

    .line 147
    .line 148
    invoke-interface {v2, v5}, Lhu1;->a(Lq60;)Ljava/lang/Object;

    .line 149
    .line 150
    .line 151
    move-result-object v4

    .line 152
    if-eq v4, v9, :cond_4

    .line 153
    .line 154
    move-object v4, v10

    .line 155
    move-object v10, v2

    .line 156
    move-object v2, v13

    .line 157
    :goto_0
    :try_start_1
    invoke-static {v11}, Lcom/oblador/keychain/KeychainModule;->access$getPrefsStorage$p(Lcom/oblador/keychain/KeychainModule;)Lcom/oblador/keychain/PrefsStorageBase;

    .line 158
    .line 159
    .line 160
    move-result-object v13

    .line 161
    invoke-interface {v13, v4}, Lcom/oblador/keychain/PrefsStorageBase;->getEncryptedEntry(Ljava/lang/String;)Lcom/oblador/keychain/PrefsStorageBase$ResultSet;

    .line 162
    .line 163
    .line 164
    move-result-object v13

    .line 165
    if-nez v13, :cond_3

    .line 166
    .line 167
    new-instance v0, Ljava/lang/StringBuilder;

    .line 168
    .line 169
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 170
    .line 171
    .line 172
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 173
    .line 174
    .line 175
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 176
    .line 177
    .line 178
    move-result-object v0

    .line 179
    invoke-static {v7, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 180
    .line 181
    .line 182
    sget-object v0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 183
    .line 184
    invoke-interface {v12, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_1
    .catch Lcom/oblador/keychain/exceptions/KeyStoreAccessException; {:try_start_1 .. :try_end_1} :catch_7
    .catch Lcom/oblador/keychain/exceptions/KeychainException; {:try_start_1 .. :try_end_1} :catch_6
    .catchall {:try_start_1 .. :try_end_1} :catchall_3

    .line 185
    .line 186
    .line 187
    invoke-interface {v10, v8}, Lhu1;->b(Ljava/lang/Object;)V

    .line 188
    .line 189
    .line 190
    return-object v6

    .line 191
    :cond_3
    :try_start_2
    iget-object v1, v13, Lcom/oblador/keychain/PrefsStorageBase$ResultSet;->cipherStorageName:Ljava/lang/String;

    .line 192
    .line 193
    invoke-virtual {v11, v1}, Lcom/oblador/keychain/KeychainModule;->getCipherStorageByName(Ljava/lang/String;)Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 194
    .line 195
    .line 196
    move-result-object v14

    .line 197
    if-eqz v14, :cond_6

    .line 198
    .line 199
    sget-object v0, Lcom/oblador/keychain/AuthenticationPolicy;->INSTANCE:Lcom/oblador/keychain/AuthenticationPolicy;

    .line 200
    .line 201
    sget-object v1, Lcom/oblador/keychain/KeychainModule;->Companion:Lcom/oblador/keychain/KeychainModule$Companion;

    .line 202
    .line 203
    invoke-static {v1, v2}, Lcom/oblador/keychain/KeychainModule$Companion;->access$getAccessControlOrDefault(Lcom/oblador/keychain/KeychainModule$Companion;Lcom/facebook/react/bridge/ReadableMap;)Ljava/lang/String;

    .line 204
    .line 205
    .line 206
    move-result-object v15

    .line 207
    invoke-virtual {v13}, Lcom/oblador/keychain/PrefsStorageBase$ResultSet;->getAuthenticators()Ljava/lang/Integer;

    .line 208
    .line 209
    .line 210
    move-result-object v3

    .line 211
    invoke-interface {v14}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->isAuthSupported()Z

    .line 212
    .line 213
    .line 214
    move-result v8
    :try_end_2
    .catch Lcom/oblador/keychain/exceptions/KeyStoreAccessException; {:try_start_2 .. :try_end_2} :catch_7
    .catch Lcom/oblador/keychain/exceptions/KeychainException; {:try_start_2 .. :try_end_2} :catch_6
    .catchall {:try_start_2 .. :try_end_2} :catchall_3

    .line 215
    move-object/from16 v16, v6

    .line 216
    .line 217
    :try_start_3
    sget v6, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 218
    .line 219
    invoke-virtual {v0, v15, v3, v8, v6}, Lcom/oblador/keychain/AuthenticationPolicy;->forRead(Ljava/lang/String;Ljava/lang/Integer;ZI)Ljava/lang/Integer;

    .line 220
    .line 221
    .line 222
    move-result-object v0

    .line 223
    invoke-virtual {v1, v2, v0}, Lcom/oblador/keychain/KeychainModule$Companion;->getPromptInfo$com_dsh_mobile_react_native_keychain_release(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/Integer;)Lsi;

    .line 224
    .line 225
    .line 226
    move-result-object v0

    .line 227
    iput-object v10, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$0:Ljava/lang/Object;

    .line 228
    .line 229
    iput-object v4, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$1:Ljava/lang/Object;

    .line 230
    .line 231
    iput-object v12, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$2:Ljava/lang/Object;

    .line 232
    .line 233
    const/4 v1, 0x0

    .line 234
    iput-object v1, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$3:Ljava/lang/Object;

    .line 235
    .line 236
    iput-object v1, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$4:Ljava/lang/Object;

    .line 237
    .line 238
    iput-object v1, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$5:Ljava/lang/Object;

    .line 239
    .line 240
    iput-object v14, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$6:Ljava/lang/Object;

    .line 241
    .line 242
    iput-object v1, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->L$7:Ljava/lang/Object;

    .line 243
    .line 244
    const/4 v1, 0x2

    .line 245
    iput v1, v5, Lcom/oblador/keychain/KeychainModule$getGenericPassword$1;->label:I

    .line 246
    .line 247
    move-object v1, v4

    .line 248
    move-object v3, v13

    .line 249
    move-object v2, v14

    .line 250
    move-object v4, v0

    .line 251
    move-object v0, v11

    .line 252
    invoke-static/range {v0 .. v5}, Lcom/oblador/keychain/KeychainModule;->access$decryptCredentials(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/PrefsStorageBase$ResultSet;Lsi;Lq60;)Ljava/lang/Object;

    .line 253
    .line 254
    .line 255
    move-result-object v0
    :try_end_3
    .catch Lcom/oblador/keychain/exceptions/KeyStoreAccessException; {:try_start_3 .. :try_end_3} :catch_5
    .catch Lcom/oblador/keychain/exceptions/KeychainException; {:try_start_3 .. :try_end_3} :catch_4
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 256
    if-ne v0, v9, :cond_5

    .line 257
    .line 258
    :cond_4
    return-object v9

    .line 259
    :cond_5
    move-object v3, v1

    .line 260
    move-object v1, v12

    .line 261
    :goto_1
    :try_start_4
    check-cast v0, Lcom/oblador/keychain/cipherStorage/CipherStorage$DecryptionResult;

    .line 262
    .line 263
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 264
    .line 265
    .line 266
    move-result-object v4

    .line 267
    const-string v5, "service"

    .line 268
    .line 269
    invoke-interface {v4, v5, v3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 270
    .line 271
    .line 272
    const-string v3, "username"

    .line 273
    .line 274
    invoke-virtual {v0}, Lcom/oblador/keychain/cipherStorage/CipherStorage$CipherResult;->getUsername()Ljava/lang/Object;

    .line 275
    .line 276
    .line 277
    move-result-object v5

    .line 278
    check-cast v5, Ljava/lang/String;

    .line 279
    .line 280
    invoke-interface {v4, v3, v5}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 281
    .line 282
    .line 283
    const-string v3, "password"

    .line 284
    .line 285
    invoke-virtual {v0}, Lcom/oblador/keychain/cipherStorage/CipherStorage$CipherResult;->getPassword()Ljava/lang/Object;

    .line 286
    .line 287
    .line 288
    move-result-object v0

    .line 289
    check-cast v0, Ljava/lang/String;

    .line 290
    .line 291
    invoke-interface {v4, v3, v0}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 292
    .line 293
    .line 294
    const-string v0, "storage"

    .line 295
    .line 296
    invoke-interface {v2}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->getCipherStorageName()Ljava/lang/String;

    .line 297
    .line 298
    .line 299
    move-result-object v2

    .line 300
    invoke-interface {v4, v0, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 301
    .line 302
    .line 303
    invoke-interface {v1, v4}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_4
    .catch Lcom/oblador/keychain/exceptions/KeyStoreAccessException; {:try_start_4 .. :try_end_4} :catch_3
    .catch Lcom/oblador/keychain/exceptions/KeychainException; {:try_start_4 .. :try_end_4} :catch_2
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 304
    .line 305
    .line 306
    :goto_2
    const/4 v1, 0x0

    .line 307
    goto/16 :goto_a

    .line 308
    .line 309
    :catchall_1
    move-exception v0

    .line 310
    move-object v3, v10

    .line 311
    goto :goto_6

    .line 312
    :catch_2
    move-exception v0

    .line 313
    move-object v3, v10

    .line 314
    goto :goto_7

    .line 315
    :catch_3
    move-exception v0

    .line 316
    move-object v3, v10

    .line 317
    goto :goto_8

    .line 318
    :cond_6
    move-object/from16 v16, v6

    .line 319
    .line 320
    :try_start_5
    new-instance v2, Lcom/oblador/keychain/exceptions/KeyStoreAccessException;

    .line 321
    .line 322
    new-instance v3, Ljava/lang/StringBuilder;

    .line 323
    .line 324
    invoke-direct {v3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 325
    .line 326
    .line 327
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 328
    .line 329
    .line 330
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 331
    .line 332
    .line 333
    move-result-object v0

    .line 334
    invoke-direct {v2, v0}, Lcom/oblador/keychain/exceptions/KeyStoreAccessException;-><init>(Ljava/lang/String;)V

    .line 335
    .line 336
    .line 337
    throw v2
    :try_end_5
    .catch Lcom/oblador/keychain/exceptions/KeyStoreAccessException; {:try_start_5 .. :try_end_5} :catch_5
    .catch Lcom/oblador/keychain/exceptions/KeychainException; {:try_start_5 .. :try_end_5} :catch_4
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 338
    :catchall_2
    move-exception v0

    .line 339
    :goto_3
    move-object v3, v10

    .line 340
    move-object v1, v12

    .line 341
    goto :goto_6

    .line 342
    :catch_4
    move-exception v0

    .line 343
    :goto_4
    move-object v3, v10

    .line 344
    move-object v1, v12

    .line 345
    goto :goto_7

    .line 346
    :catch_5
    move-exception v0

    .line 347
    :goto_5
    move-object v3, v10

    .line 348
    move-object v1, v12

    .line 349
    goto :goto_8

    .line 350
    :catchall_3
    move-exception v0

    .line 351
    move-object/from16 v16, v6

    .line 352
    .line 353
    goto :goto_3

    .line 354
    :goto_6
    :try_start_6
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 355
    .line 356
    .line 357
    move-result-object v2

    .line 358
    invoke-static {v7, v2, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 359
    .line 360
    .line 361
    const-string v2, "E_INTERNAL_ERROR"

    .line 362
    .line 363
    invoke-interface {v1, v2, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 364
    .line 365
    .line 366
    goto :goto_9

    .line 367
    :catch_6
    move-exception v0

    .line 368
    move-object/from16 v16, v6

    .line 369
    .line 370
    goto :goto_4

    .line 371
    :goto_7
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 372
    .line 373
    .line 374
    move-result-object v2

    .line 375
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 376
    .line 377
    .line 378
    invoke-static {v7, v2}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 379
    .line 380
    .line 381
    invoke-virtual {v0}, Lcom/oblador/keychain/exceptions/KeychainException;->getErrorCode()Ljava/lang/String;

    .line 382
    .line 383
    .line 384
    move-result-object v2

    .line 385
    invoke-interface {v1, v2, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 386
    .line 387
    .line 388
    goto :goto_9

    .line 389
    :catch_7
    move-exception v0

    .line 390
    move-object/from16 v16, v6

    .line 391
    .line 392
    goto :goto_5

    .line 393
    :goto_8
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 394
    .line 395
    .line 396
    move-result-object v2

    .line 397
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 398
    .line 399
    .line 400
    invoke-static {v7, v2}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 401
    .line 402
    .line 403
    const-string v2, "E_STORAGE_ACCESS_ERROR"

    .line 404
    .line 405
    invoke-interface {v1, v2, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 406
    .line 407
    .line 408
    :goto_9
    move-object v10, v3

    .line 409
    goto :goto_2

    .line 410
    :goto_a
    invoke-interface {v10, v1}, Lhu1;->b(Ljava/lang/Object;)V

    .line 411
    .line 412
    .line 413
    return-object v16

    .line 414
    :catchall_4
    move-exception v0

    .line 415
    const/4 v1, 0x0

    .line 416
    invoke-interface {v3, v1}, Lhu1;->b(Ljava/lang/Object;)V

    .line 417
    .line 418
    .line 419
    throw v0
.end method
