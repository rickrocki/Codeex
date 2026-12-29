.class final Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/oblador/keychain/KeychainModule;->setGenericPassword(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V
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
    c = "com.oblador.keychain.KeychainModule$setGenericPassword$1"
    f = "KeychainModule.kt"
    l = {
        0x33d,
        0xcd
    }
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $alias:Ljava/lang/String;

.field final synthetic $credentialKind:Ljava/lang/String;

.field final synthetic $options:Lcom/facebook/react/bridge/ReadableMap;

.field final synthetic $password:Ljava/lang/String;

.field final synthetic $promise:Lcom/facebook/react/bridge/Promise;

.field final synthetic $username:Ljava/lang/String;

.field L$0:Ljava/lang/Object;

.field L$1:Ljava/lang/Object;

.field L$2:Ljava/lang/Object;

.field L$3:Ljava/lang/Object;

.field L$4:Ljava/lang/Object;

.field L$5:Ljava/lang/Object;

.field L$6:Ljava/lang/Object;

.field L$7:Ljava/lang/Object;

.field L$8:Ljava/lang/Object;

.field L$9:Ljava/lang/Object;

.field label:I

.field final synthetic this$0:Lcom/oblador/keychain/KeychainModule;


# direct methods
.method public constructor <init>(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/oblador/keychain/KeychainModule;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Lcom/facebook/react/bridge/ReadableMap;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Lcom/facebook/react/bridge/Promise;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$username:Ljava/lang/String;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$password:Ljava/lang/String;

    .line 6
    .line 7
    iput-object p4, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$options:Lcom/facebook/react/bridge/ReadableMap;

    .line 8
    .line 9
    iput-object p5, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$alias:Ljava/lang/String;

    .line 10
    .line 11
    iput-object p6, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$credentialKind:Ljava/lang/String;

    .line 12
    .line 13
    iput-object p7, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 14
    .line 15
    const/4 p1, 0x2

    .line 16
    invoke-direct {p0, p1, p8}, Lht2;-><init>(ILq60;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 9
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
    new-instance v0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$username:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$password:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$options:Lcom/facebook/react/bridge/ReadableMap;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$alias:Ljava/lang/String;

    .line 12
    .line 13
    iget-object v6, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$credentialKind:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v7, p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 16
    .line 17
    move-object v8, p2

    .line 18
    invoke-direct/range {v0 .. v8}, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;-><init>(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;Lq60;)V

    .line 19
    .line 20
    .line 21
    return-object v0
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lp70;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->invoke(Lp70;Lq60;)Ljava/lang/Object;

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
    invoke-virtual {p0, p1, p2}, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 17

    .line 1
    move-object/from16 v7, p0

    .line 2
    .line 3
    iget v0, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->label:I

    .line 4
    .line 5
    const/4 v1, 0x2

    .line 6
    const/4 v2, 0x1

    .line 7
    const-string v8, "RNKeychainManager"

    .line 8
    .line 9
    const/4 v9, 0x0

    .line 10
    sget-object v10, Lq70;->W:Lq70;

    .line 11
    .line 12
    if-eqz v0, :cond_2

    .line 13
    .line 14
    if-eq v0, v2, :cond_1

    .line 15
    .line 16
    if-ne v0, v1, :cond_0

    .line 17
    .line 18
    iget-object v0, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$9:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast v0, Lsi;

    .line 21
    .line 22
    iget-object v0, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$8:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast v0, Ljava/lang/Integer;

    .line 25
    .line 26
    iget-object v1, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$7:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast v1, Ljava/lang/String;

    .line 29
    .line 30
    iget-object v1, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$6:Ljava/lang/Object;

    .line 31
    .line 32
    check-cast v1, Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 33
    .line 34
    iget-object v2, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$5:Ljava/lang/Object;

    .line 35
    .line 36
    check-cast v2, Lcom/oblador/keychain/SecurityLevel;

    .line 37
    .line 38
    iget-object v2, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$4:Ljava/lang/Object;

    .line 39
    .line 40
    check-cast v2, Lcom/facebook/react/bridge/Promise;

    .line 41
    .line 42
    iget-object v3, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$3:Ljava/lang/Object;

    .line 43
    .line 44
    check-cast v3, Ljava/lang/String;

    .line 45
    .line 46
    iget-object v4, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$2:Ljava/lang/Object;

    .line 47
    .line 48
    check-cast v4, Ljava/lang/String;

    .line 49
    .line 50
    iget-object v5, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$1:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast v5, Lcom/oblador/keychain/KeychainModule;

    .line 53
    .line 54
    iget-object v6, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$0:Ljava/lang/Object;

    .line 55
    .line 56
    check-cast v6, Lhu1;

    .line 57
    .line 58
    :try_start_0
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Lcom/oblador/keychain/exceptions/EmptyParameterException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Lcom/oblador/keychain/exceptions/KeychainException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 59
    .line 60
    .line 61
    move-object v12, v3

    .line 62
    move-object/from16 v3, p1

    .line 63
    .line 64
    goto/16 :goto_2

    .line 65
    .line 66
    :cond_0
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 67
    .line 68
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    return-object v9

    .line 72
    :cond_1
    iget-object v0, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$7:Ljava/lang/Object;

    .line 73
    .line 74
    check-cast v0, Lcom/facebook/react/bridge/Promise;

    .line 75
    .line 76
    iget-object v2, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$6:Ljava/lang/Object;

    .line 77
    .line 78
    check-cast v2, Ljava/lang/String;

    .line 79
    .line 80
    iget-object v3, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$5:Ljava/lang/Object;

    .line 81
    .line 82
    check-cast v3, Ljava/lang/String;

    .line 83
    .line 84
    iget-object v4, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$4:Ljava/lang/Object;

    .line 85
    .line 86
    check-cast v4, Lcom/oblador/keychain/KeychainModule;

    .line 87
    .line 88
    iget-object v5, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$3:Ljava/lang/Object;

    .line 89
    .line 90
    check-cast v5, Lcom/facebook/react/bridge/ReadableMap;

    .line 91
    .line 92
    iget-object v6, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$2:Ljava/lang/Object;

    .line 93
    .line 94
    check-cast v6, Ljava/lang/String;

    .line 95
    .line 96
    iget-object v11, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$1:Ljava/lang/Object;

    .line 97
    .line 98
    check-cast v11, Ljava/lang/String;

    .line 99
    .line 100
    iget-object v12, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$0:Ljava/lang/Object;

    .line 101
    .line 102
    check-cast v12, Lhu1;

    .line 103
    .line 104
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 105
    .line 106
    .line 107
    move-object v13, v12

    .line 108
    move-object v12, v2

    .line 109
    move-object v2, v11

    .line 110
    move-object v11, v13

    .line 111
    move-object v13, v0

    .line 112
    :goto_0
    move-object v0, v4

    .line 113
    move-object v4, v6

    .line 114
    goto :goto_1

    .line 115
    :cond_2
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 116
    .line 117
    .line 118
    iget-object v0, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 119
    .line 120
    invoke-static {v0}, Lcom/oblador/keychain/KeychainModule;->access$getMutex$p(Lcom/oblador/keychain/KeychainModule;)Lhu1;

    .line 121
    .line 122
    .line 123
    move-result-object v0

    .line 124
    iget-object v11, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$username:Ljava/lang/String;

    .line 125
    .line 126
    iget-object v6, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$password:Ljava/lang/String;

    .line 127
    .line 128
    iget-object v5, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$options:Lcom/facebook/react/bridge/ReadableMap;

    .line 129
    .line 130
    iget-object v4, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 131
    .line 132
    iget-object v3, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$alias:Ljava/lang/String;

    .line 133
    .line 134
    iget-object v12, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$credentialKind:Ljava/lang/String;

    .line 135
    .line 136
    iget-object v13, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 137
    .line 138
    iput-object v0, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$0:Ljava/lang/Object;

    .line 139
    .line 140
    iput-object v11, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$1:Ljava/lang/Object;

    .line 141
    .line 142
    iput-object v6, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$2:Ljava/lang/Object;

    .line 143
    .line 144
    iput-object v5, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$3:Ljava/lang/Object;

    .line 145
    .line 146
    iput-object v4, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$4:Ljava/lang/Object;

    .line 147
    .line 148
    iput-object v3, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$5:Ljava/lang/Object;

    .line 149
    .line 150
    iput-object v12, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$6:Ljava/lang/Object;

    .line 151
    .line 152
    iput-object v13, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$7:Ljava/lang/Object;

    .line 153
    .line 154
    iput v2, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->label:I

    .line 155
    .line 156
    invoke-interface {v0, v7}, Lhu1;->a(Lq60;)Ljava/lang/Object;

    .line 157
    .line 158
    .line 159
    move-result-object v2

    .line 160
    if-eq v2, v10, :cond_3

    .line 161
    .line 162
    move-object v2, v11

    .line 163
    move-object v11, v0

    .line 164
    goto :goto_0

    .line 165
    :goto_1
    :try_start_1
    sget-object v6, Lcom/oblador/keychain/KeychainModule;->Companion:Lcom/oblador/keychain/KeychainModule$Companion;

    .line 166
    .line 167
    invoke-virtual {v6, v2, v4}, Lcom/oblador/keychain/KeychainModule$Companion;->throwIfEmptyLoginPassword(Ljava/lang/String;Ljava/lang/String;)V

    .line 168
    .line 169
    .line 170
    invoke-static {v6, v5}, Lcom/oblador/keychain/KeychainModule$Companion;->access$getSecurityLevelOrDefault(Lcom/oblador/keychain/KeychainModule$Companion;Lcom/facebook/react/bridge/ReadableMap;)Lcom/oblador/keychain/SecurityLevel;

    .line 171
    .line 172
    .line 173
    move-result-object v14

    .line 174
    move-object v15, v2

    .line 175
    invoke-static {v0, v5}, Lcom/oblador/keychain/KeychainModule;->access$getSelectedStorage(Lcom/oblador/keychain/KeychainModule;Lcom/facebook/react/bridge/ReadableMap;)Lcom/oblador/keychain/cipherStorage/CipherStorage;

    .line 176
    .line 177
    .line 178
    move-result-object v2

    .line 179
    invoke-virtual {v6, v2, v14}, Lcom/oblador/keychain/KeychainModule$Companion;->throwIfInsufficientLevel(Lcom/oblador/keychain/cipherStorage/CipherStorage;Lcom/oblador/keychain/SecurityLevel;)V

    .line 180
    .line 181
    .line 182
    invoke-static {v6, v5}, Lcom/oblador/keychain/KeychainModule$Companion;->access$getAccessControlOrDefault(Lcom/oblador/keychain/KeychainModule$Companion;Lcom/facebook/react/bridge/ReadableMap;)Ljava/lang/String;

    .line 183
    .line 184
    .line 185
    move-result-object v1

    .line 186
    sget-object v9, Lcom/oblador/keychain/AuthenticationPolicy;->INSTANCE:Lcom/oblador/keychain/AuthenticationPolicy;

    .line 187
    .line 188
    move-object/from16 p1, v4

    .line 189
    .line 190
    invoke-interface {v2}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->isAuthSupported()Z

    .line 191
    .line 192
    .line 193
    move-result v4

    .line 194
    move-object/from16 v16, v14

    .line 195
    .line 196
    sget v14, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 197
    .line 198
    invoke-virtual {v9, v1, v4, v14}, Lcom/oblador/keychain/AuthenticationPolicy;->forWrite(Ljava/lang/String;ZI)Ljava/lang/Integer;

    .line 199
    .line 200
    .line 201
    move-result-object v9

    .line 202
    invoke-virtual {v6, v5, v9}, Lcom/oblador/keychain/KeychainModule$Companion;->getPromptInfo$com_dsh_mobile_react_native_keychain_release(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/Integer;)Lsi;

    .line 203
    .line 204
    .line 205
    move-result-object v6

    .line 206
    iput-object v11, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$0:Ljava/lang/Object;

    .line 207
    .line 208
    iput-object v0, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$1:Ljava/lang/Object;

    .line 209
    .line 210
    iput-object v3, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$2:Ljava/lang/Object;

    .line 211
    .line 212
    iput-object v12, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$3:Ljava/lang/Object;

    .line 213
    .line 214
    iput-object v13, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$4:Ljava/lang/Object;

    .line 215
    .line 216
    const/4 v1, 0x0

    .line 217
    iput-object v1, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$5:Ljava/lang/Object;

    .line 218
    .line 219
    iput-object v2, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$6:Ljava/lang/Object;

    .line 220
    .line 221
    iput-object v1, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$7:Ljava/lang/Object;

    .line 222
    .line 223
    iput-object v9, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$8:Ljava/lang/Object;

    .line 224
    .line 225
    iput-object v1, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->L$9:Ljava/lang/Object;

    .line 226
    .line 227
    const/4 v1, 0x2

    .line 228
    iput v1, v7, Lcom/oblador/keychain/KeychainModule$setGenericPassword$1;->label:I

    .line 229
    .line 230
    move-object/from16 v4, p1

    .line 231
    .line 232
    move-object v1, v3

    .line 233
    move-object v3, v15

    .line 234
    move-object/from16 v5, v16

    .line 235
    .line 236
    invoke-static/range {v0 .. v7}, Lcom/oblador/keychain/KeychainModule;->access$encryptToResult(Lcom/oblador/keychain/KeychainModule;Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage;Ljava/lang/String;Ljava/lang/String;Lcom/oblador/keychain/SecurityLevel;Lsi;Lq60;)Ljava/lang/Object;

    .line 237
    .line 238
    .line 239
    move-result-object v3
    :try_end_1
    .catch Lcom/oblador/keychain/exceptions/EmptyParameterException; {:try_start_1 .. :try_end_1} :catch_3
    .catch Lcom/oblador/keychain/exceptions/KeychainException; {:try_start_1 .. :try_end_1} :catch_2
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 240
    if-ne v3, v10, :cond_4

    .line 241
    .line 242
    :cond_3
    return-object v10

    .line 243
    :cond_4
    move-object v5, v0

    .line 244
    move-object v4, v1

    .line 245
    move-object v1, v2

    .line 246
    move-object v0, v9

    .line 247
    move-object v6, v11

    .line 248
    move-object v2, v13

    .line 249
    :goto_2
    :try_start_2
    check-cast v3, Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;

    .line 250
    .line 251
    invoke-static {v5}, Lcom/oblador/keychain/KeychainModule;->access$getPrefsStorage$p(Lcom/oblador/keychain/KeychainModule;)Lcom/oblador/keychain/PrefsStorageBase;

    .line 252
    .line 253
    .line 254
    move-result-object v5

    .line 255
    invoke-interface {v5, v4, v3, v0, v12}, Lcom/oblador/keychain/PrefsStorageBase;->storeEncryptedEntry(Ljava/lang/String;Lcom/oblador/keychain/cipherStorage/CipherStorage$EncryptionResult;Ljava/lang/Integer;Ljava/lang/String;)V

    .line 256
    .line 257
    .line 258
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 259
    .line 260
    .line 261
    move-result-object v0

    .line 262
    const-string v3, "service"

    .line 263
    .line 264
    invoke-interface {v0, v3, v4}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 265
    .line 266
    .line 267
    const-string v3, "storage"

    .line 268
    .line 269
    invoke-interface {v1}, Lcom/oblador/keychain/cipherStorage/CipherStorage;->getCipherStorageName()Ljava/lang/String;

    .line 270
    .line 271
    .line 272
    move-result-object v1

    .line 273
    invoke-interface {v0, v3, v1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 274
    .line 275
    .line 276
    invoke-interface {v2, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_2
    .catch Lcom/oblador/keychain/exceptions/EmptyParameterException; {:try_start_2 .. :try_end_2} :catch_1
    .catch Lcom/oblador/keychain/exceptions/KeychainException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 277
    .line 278
    .line 279
    goto :goto_6

    .line 280
    :catchall_0
    move-exception v0

    .line 281
    goto :goto_3

    .line 282
    :catch_0
    move-exception v0

    .line 283
    goto :goto_4

    .line 284
    :catch_1
    move-exception v0

    .line 285
    goto :goto_5

    .line 286
    :catchall_1
    move-exception v0

    .line 287
    move-object v6, v11

    .line 288
    move-object v2, v13

    .line 289
    :goto_3
    :try_start_3
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 290
    .line 291
    .line 292
    move-result-object v1

    .line 293
    invoke-static {v8, v1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 294
    .line 295
    .line 296
    const-string v1, "E_INTERNAL_ERROR"

    .line 297
    .line 298
    invoke-interface {v2, v1, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 299
    .line 300
    .line 301
    goto :goto_6

    .line 302
    :catch_2
    move-exception v0

    .line 303
    move-object v6, v11

    .line 304
    move-object v2, v13

    .line 305
    :goto_4
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 306
    .line 307
    .line 308
    move-result-object v1

    .line 309
    invoke-static {v8, v1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 310
    .line 311
    .line 312
    invoke-virtual {v0}, Lcom/oblador/keychain/exceptions/KeychainException;->getErrorCode()Ljava/lang/String;

    .line 313
    .line 314
    .line 315
    move-result-object v1

    .line 316
    invoke-interface {v2, v1, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 317
    .line 318
    .line 319
    goto :goto_6

    .line 320
    :catch_3
    move-exception v0

    .line 321
    move-object v6, v11

    .line 322
    move-object v2, v13

    .line 323
    :goto_5
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 324
    .line 325
    .line 326
    move-result-object v1

    .line 327
    invoke-static {v8, v1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 328
    .line 329
    .line 330
    const-string v1, "E_INVALID_PARAMETERS"

    .line 331
    .line 332
    invoke-interface {v2, v1, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 333
    .line 334
    .line 335
    :goto_6
    const/4 v1, 0x0

    .line 336
    invoke-interface {v6, v1}, Lhu1;->b(Ljava/lang/Object;)V

    .line 337
    .line 338
    .line 339
    sget-object v0, Ln13;->a:Ln13;

    .line 340
    .line 341
    return-object v0

    .line 342
    :catchall_2
    move-exception v0

    .line 343
    const/4 v1, 0x0

    .line 344
    invoke-interface {v6, v1}, Lhu1;->b(Ljava/lang/Object;)V

    .line 345
    .line 346
    .line 347
    throw v0
.end method
