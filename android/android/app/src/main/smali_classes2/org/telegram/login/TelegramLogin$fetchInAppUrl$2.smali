.class final Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lorg/telegram/login/TelegramLogin;->fetchInAppUrl(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lq60;)Ljava/lang/Object;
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
    c = "org.telegram.login.TelegramLogin$fetchInAppUrl$2"
    f = "TelegramLogin.kt"
    l = {}
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $clientId:Ljava/lang/String;

.field final synthetic $codeChallenge:Ljava/lang/String;

.field final synthetic $redirectUri:Ljava/lang/String;

.field label:I


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;->$clientId:Ljava/lang/String;

    .line 2
    .line 3
    iput-object p2, p0, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;->$redirectUri:Ljava/lang/String;

    .line 4
    .line 5
    iput-object p3, p0, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;->$codeChallenge:Ljava/lang/String;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2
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
    new-instance p1, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;

    .line 2
    .line 3
    iget-object v0, p0, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;->$clientId:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v1, p0, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;->$redirectUri:Ljava/lang/String;

    .line 6
    .line 7
    iget-object p0, p0, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;->$codeChallenge:Ljava/lang/String;

    .line 8
    .line 9
    invoke-direct {p1, v0, v1, p0, p2}, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lq60;)V

    .line 10
    .line 11
    .line 12
    return-object p1
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lp70;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;->invoke(Lp70;Lq60;)Ljava/lang/Object;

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
    invoke-virtual {p0, p1, p2}, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 5

    .line 1
    const-string v0, "HTTP "

    .line 2
    .line 3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    iget p1, p0, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;->label:I

    .line 7
    .line 8
    if-nez p1, :cond_4

    .line 9
    .line 10
    sget-object p1, Lorg/telegram/login/TelegramLogin;->INSTANCE:Lorg/telegram/login/TelegramLogin;

    .line 11
    .line 12
    invoke-static {p1}, Lorg/telegram/login/TelegramLogin;->access$buildScopeString(Lorg/telegram/login/TelegramLogin;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    const-string v2, "https://oauth.telegram.org/crossapp"

    .line 17
    .line 18
    invoke-static {v2}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    invoke-virtual {v2}, Landroid/net/Uri;->buildUpon()Landroid/net/Uri$Builder;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    const-string v3, "client_id"

    .line 27
    .line 28
    iget-object v4, p0, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;->$clientId:Ljava/lang/String;

    .line 29
    .line 30
    invoke-virtual {v2, v3, v4}, Landroid/net/Uri$Builder;->appendQueryParameter(Ljava/lang/String;Ljava/lang/String;)Landroid/net/Uri$Builder;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    const-string v3, "response_type"

    .line 35
    .line 36
    const-string v4, "code"

    .line 37
    .line 38
    invoke-virtual {v2, v3, v4}, Landroid/net/Uri$Builder;->appendQueryParameter(Ljava/lang/String;Ljava/lang/String;)Landroid/net/Uri$Builder;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    const-string v3, "scope"

    .line 43
    .line 44
    invoke-virtual {v2, v3, v1}, Landroid/net/Uri$Builder;->appendQueryParameter(Ljava/lang/String;Ljava/lang/String;)Landroid/net/Uri$Builder;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    const-string v2, "redirect_uri"

    .line 49
    .line 50
    iget-object v3, p0, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;->$redirectUri:Ljava/lang/String;

    .line 51
    .line 52
    invoke-virtual {v1, v2, v3}, Landroid/net/Uri$Builder;->appendQueryParameter(Ljava/lang/String;Ljava/lang/String;)Landroid/net/Uri$Builder;

    .line 53
    .line 54
    .line 55
    move-result-object v1

    .line 56
    const-string v2, "android_sdk"

    .line 57
    .line 58
    const-string v3, "1"

    .line 59
    .line 60
    invoke-virtual {v1, v2, v3}, Landroid/net/Uri$Builder;->appendQueryParameter(Ljava/lang/String;Ljava/lang/String;)Landroid/net/Uri$Builder;

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    const-string v2, "code_challenge"

    .line 65
    .line 66
    iget-object p0, p0, Lorg/telegram/login/TelegramLogin$fetchInAppUrl$2;->$codeChallenge:Ljava/lang/String;

    .line 67
    .line 68
    invoke-virtual {v1, v2, p0}, Landroid/net/Uri$Builder;->appendQueryParameter(Ljava/lang/String;Ljava/lang/String;)Landroid/net/Uri$Builder;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    const-string v1, "code_challenge_method"

    .line 73
    .line 74
    const-string v2, "S256"

    .line 75
    .line 76
    invoke-virtual {p0, v1, v2}, Landroid/net/Uri$Builder;->appendQueryParameter(Ljava/lang/String;Ljava/lang/String;)Landroid/net/Uri$Builder;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    invoke-virtual {p0}, Landroid/net/Uri$Builder;->build()Landroid/net/Uri;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    invoke-virtual {p0}, Landroid/net/Uri;->toString()Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 89
    .line 90
    .line 91
    new-instance v1, Ljava/net/URL;

    .line 92
    .line 93
    invoke-direct {v1, p0}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    .line 94
    .line 95
    .line 96
    invoke-virtual {v1}, Ljava/net/URL;->openConnection()Ljava/net/URLConnection;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 101
    .line 102
    .line 103
    check-cast p0, Ljava/net/HttpURLConnection;

    .line 104
    .line 105
    const-string v1, "GET"

    .line 106
    .line 107
    invoke-virtual {p0, v1}, Ljava/net/HttpURLConnection;->setRequestMethod(Ljava/lang/String;)V

    .line 108
    .line 109
    .line 110
    const/16 v1, 0x3a98

    .line 111
    .line 112
    invoke-virtual {p0, v1}, Ljava/net/URLConnection;->setConnectTimeout(I)V

    .line 113
    .line 114
    .line 115
    invoke-virtual {p0, v1}, Ljava/net/URLConnection;->setReadTimeout(I)V

    .line 116
    .line 117
    .line 118
    const-string v1, "Accept"

    .line 119
    .line 120
    const-string v2, "application/json"

    .line 121
    .line 122
    invoke-virtual {p0, v1, v2}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 123
    .line 124
    .line 125
    :try_start_0
    invoke-virtual {p0}, Ljava/net/HttpURLConnection;->getResponseCode()I

    .line 126
    .line 127
    .line 128
    move-result v1

    .line 129
    const/16 v2, 0xc8

    .line 130
    .line 131
    const/16 v3, 0x2000

    .line 132
    .line 133
    if-eq v1, v2, :cond_1

    .line 134
    .line 135
    invoke-virtual {p0}, Ljava/net/HttpURLConnection;->getErrorStream()Ljava/io/InputStream;

    .line 136
    .line 137
    .line 138
    move-result-object p1

    .line 139
    if-eqz p1, :cond_0

    .line 140
    .line 141
    sget-object v2, Lr00;->a:Ljava/nio/charset/Charset;

    .line 142
    .line 143
    new-instance v4, Ljava/io/InputStreamReader;

    .line 144
    .line 145
    invoke-direct {v4, p1, v2}, Ljava/io/InputStreamReader;-><init>(Ljava/io/InputStream;Ljava/nio/charset/Charset;)V

    .line 146
    .line 147
    .line 148
    new-instance p1, Ljava/io/BufferedReader;

    .line 149
    .line 150
    invoke-direct {p1, v4, v3}, Ljava/io/BufferedReader;-><init>(Ljava/io/Reader;I)V

    .line 151
    .line 152
    .line 153
    invoke-static {p1}, Lly3;->a(Ljava/io/Reader;)Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object p1

    .line 157
    goto :goto_0

    .line 158
    :cond_0
    const-string p1, ""

    .line 159
    .line 160
    :goto_0
    new-instance v2, Lorg/telegram/login/TelegramLogin$InAppResult$Error;

    .line 161
    .line 162
    new-instance v3, Ljava/lang/StringBuilder;

    .line 163
    .line 164
    invoke-direct {v3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 165
    .line 166
    .line 167
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 168
    .line 169
    .line 170
    const-string v0, ": "

    .line 171
    .line 172
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 173
    .line 174
    .line 175
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 176
    .line 177
    .line 178
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 179
    .line 180
    .line 181
    move-result-object p1

    .line 182
    invoke-direct {v2, p1}, Lorg/telegram/login/TelegramLogin$InAppResult$Error;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 183
    .line 184
    .line 185
    invoke-virtual {p0}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 186
    .line 187
    .line 188
    return-object v2

    .line 189
    :cond_1
    :try_start_1
    invoke-virtual {p0}, Ljava/net/URLConnection;->getInputStream()Ljava/io/InputStream;

    .line 190
    .line 191
    .line 192
    move-result-object v0

    .line 193
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 194
    .line 195
    .line 196
    sget-object v1, Lr00;->a:Ljava/nio/charset/Charset;

    .line 197
    .line 198
    new-instance v2, Ljava/io/InputStreamReader;

    .line 199
    .line 200
    invoke-direct {v2, v0, v1}, Ljava/io/InputStreamReader;-><init>(Ljava/io/InputStream;Ljava/nio/charset/Charset;)V

    .line 201
    .line 202
    .line 203
    new-instance v0, Ljava/io/BufferedReader;

    .line 204
    .line 205
    invoke-direct {v0, v2, v3}, Ljava/io/BufferedReader;-><init>(Ljava/io/Reader;I)V

    .line 206
    .line 207
    .line 208
    invoke-static {v0}, Lly3;->a(Ljava/io/Reader;)Ljava/lang/String;

    .line 209
    .line 210
    .line 211
    move-result-object v0

    .line 212
    invoke-static {p1, v0}, Lorg/telegram/login/TelegramLogin;->access$parseTgUrl(Lorg/telegram/login/TelegramLogin;Ljava/lang/String;)Ljava/lang/String;

    .line 213
    .line 214
    .line 215
    move-result-object p1

    .line 216
    if-nez p1, :cond_2

    .line 217
    .line 218
    new-instance p1, Lorg/telegram/login/TelegramLogin$InAppResult$Error;

    .line 219
    .line 220
    const-string v0, "No tg_url in response"

    .line 221
    .line 222
    invoke-direct {p1, v0}, Lorg/telegram/login/TelegramLogin$InAppResult$Error;-><init>(Ljava/lang/String;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 223
    .line 224
    .line 225
    invoke-virtual {p0}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 226
    .line 227
    .line 228
    return-object p1

    .line 229
    :cond_2
    :try_start_2
    new-instance v0, Lorg/telegram/login/TelegramLogin$InAppResult$Success;

    .line 230
    .line 231
    invoke-direct {v0, p1}, Lorg/telegram/login/TelegramLogin$InAppResult$Success;-><init>(Ljava/lang/String;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 232
    .line 233
    .line 234
    goto :goto_1

    .line 235
    :catch_0
    move-exception p1

    .line 236
    :try_start_3
    new-instance v0, Lorg/telegram/login/TelegramLogin$InAppResult$Error;

    .line 237
    .line 238
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 239
    .line 240
    .line 241
    move-result-object p1

    .line 242
    if-nez p1, :cond_3

    .line 243
    .line 244
    const-string p1, "Network error"

    .line 245
    .line 246
    :cond_3
    invoke-direct {v0, p1}, Lorg/telegram/login/TelegramLogin$InAppResult$Error;-><init>(Ljava/lang/String;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 247
    .line 248
    .line 249
    :goto_1
    invoke-virtual {p0}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 250
    .line 251
    .line 252
    return-object v0

    .line 253
    :catchall_0
    move-exception p1

    .line 254
    invoke-virtual {p0}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 255
    .line 256
    .line 257
    throw p1

    .line 258
    :cond_4
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 259
    .line 260
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 261
    .line 262
    .line 263
    const/4 p0, 0x0

    .line 264
    return-object p0
.end method
