.class final Lorg/telegram/login/TelegramLogin$exchangeCode$2;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lorg/telegram/login/TelegramLogin;->exchangeCode(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lq60;)Ljava/lang/Object;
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
    c = "org.telegram.login.TelegramLogin$exchangeCode$2"
    f = "TelegramLogin.kt"
    l = {}
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $clientId:Ljava/lang/String;

.field final synthetic $code:Ljava/lang/String;

.field final synthetic $codeVerifier:Ljava/lang/String;

.field final synthetic $redirectUri:Ljava/lang/String;

.field label:I


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->$clientId:Ljava/lang/String;

    .line 2
    .line 3
    iput-object p2, p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->$code:Ljava/lang/String;

    .line 4
    .line 5
    iput-object p3, p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->$redirectUri:Ljava/lang/String;

    .line 6
    .line 7
    iput-object p4, p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->$codeVerifier:Ljava/lang/String;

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
    new-instance v0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;

    .line 2
    .line 3
    iget-object v1, p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->$clientId:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->$code:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->$redirectUri:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v4, p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->$codeVerifier:Ljava/lang/String;

    .line 10
    .line 11
    move-object v5, p2

    .line 12
    invoke-direct/range {v0 .. v5}, Lorg/telegram/login/TelegramLogin$exchangeCode$2;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lq60;)V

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

    invoke-virtual {p0, p1, p2}, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->invoke(Lp70;Lq60;)Ljava/lang/Object;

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
    invoke-virtual {p0, p1, p2}, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 7

    .line 1
    const-string v0, "UTF-8"

    .line 2
    .line 3
    const-string v1, "HTTP "

    .line 4
    .line 5
    const-string v2, "grant_type=authorization_code&client_id="

    .line 6
    .line 7
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 8
    .line 9
    .line 10
    iget p1, p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->label:I

    .line 11
    .line 12
    if-nez p1, :cond_5

    .line 13
    .line 14
    new-instance p1, Ljava/net/URL;

    .line 15
    .line 16
    const-string v3, "https://oauth.telegram.org/token"

    .line 17
    .line 18
    invoke-direct {p1, v3}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p1}, Ljava/net/URL;->openConnection()Ljava/net/URLConnection;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    check-cast p1, Ljava/net/HttpURLConnection;

    .line 29
    .line 30
    const-string v3, "POST"

    .line 31
    .line 32
    invoke-virtual {p1, v3}, Ljava/net/HttpURLConnection;->setRequestMethod(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    const/4 v3, 0x1

    .line 36
    invoke-virtual {p1, v3}, Ljava/net/URLConnection;->setDoOutput(Z)V

    .line 37
    .line 38
    .line 39
    const/16 v3, 0x3a98

    .line 40
    .line 41
    invoke-virtual {p1, v3}, Ljava/net/URLConnection;->setConnectTimeout(I)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {p1, v3}, Ljava/net/URLConnection;->setReadTimeout(I)V

    .line 45
    .line 46
    .line 47
    const-string v3, "Content-Type"

    .line 48
    .line 49
    const-string v4, "application/x-www-form-urlencoded"

    .line 50
    .line 51
    invoke-virtual {p1, v3, v4}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    const-string v3, "Accept"

    .line 55
    .line 56
    const-string v4, "application/json"

    .line 57
    .line 58
    invoke-virtual {p1, v3, v4}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    :try_start_0
    iget-object v3, p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->$clientId:Ljava/lang/String;

    .line 62
    .line 63
    iget-object v4, p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->$code:Ljava/lang/String;

    .line 64
    .line 65
    iget-object v5, p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->$redirectUri:Ljava/lang/String;

    .line 66
    .line 67
    iget-object p0, p0, Lorg/telegram/login/TelegramLogin$exchangeCode$2;->$codeVerifier:Ljava/lang/String;

    .line 68
    .line 69
    new-instance v6, Ljava/lang/StringBuilder;

    .line 70
    .line 71
    invoke-direct {v6, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    invoke-static {v3, v0}, Ljava/net/URLEncoder;->encode(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v2

    .line 78
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 79
    .line 80
    .line 81
    const-string v2, "&code="

    .line 82
    .line 83
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 84
    .line 85
    .line 86
    invoke-static {v4, v0}, Ljava/net/URLEncoder;->encode(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object v2

    .line 90
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    const-string v2, "&redirect_uri="

    .line 94
    .line 95
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 96
    .line 97
    .line 98
    invoke-static {v5, v0}, Ljava/net/URLEncoder;->encode(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object v2

    .line 102
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    const-string v2, "&code_verifier="

    .line 106
    .line 107
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 108
    .line 109
    .line 110
    invoke-static {p0, v0}, Ljava/net/URLEncoder;->encode(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object p0

    .line 114
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    new-instance v0, Ljava/io/OutputStreamWriter;

    .line 122
    .line 123
    invoke-virtual {p1}, Ljava/net/URLConnection;->getOutputStream()Ljava/io/OutputStream;

    .line 124
    .line 125
    .line 126
    move-result-object v2

    .line 127
    invoke-direct {v0, v2}, Ljava/io/OutputStreamWriter;-><init>(Ljava/io/OutputStream;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 128
    .line 129
    .line 130
    :try_start_1
    invoke-virtual {v0, p0}, Ljava/io/Writer;->write(Ljava/lang/String;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 131
    .line 132
    .line 133
    :try_start_2
    invoke-interface {v0}, Ljava/io/Closeable;->close()V

    .line 134
    .line 135
    .line 136
    invoke-virtual {p1}, Ljava/net/HttpURLConnection;->getResponseCode()I

    .line 137
    .line 138
    .line 139
    move-result p0

    .line 140
    const/16 v0, 0x2000

    .line 141
    .line 142
    const/16 v2, 0xc8

    .line 143
    .line 144
    if-ne p0, v2, :cond_0

    .line 145
    .line 146
    invoke-virtual {p1}, Ljava/net/URLConnection;->getInputStream()Ljava/io/InputStream;

    .line 147
    .line 148
    .line 149
    move-result-object v3

    .line 150
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 151
    .line 152
    .line 153
    sget-object v4, Lr00;->a:Ljava/nio/charset/Charset;

    .line 154
    .line 155
    new-instance v5, Ljava/io/InputStreamReader;

    .line 156
    .line 157
    invoke-direct {v5, v3, v4}, Ljava/io/InputStreamReader;-><init>(Ljava/io/InputStream;Ljava/nio/charset/Charset;)V

    .line 158
    .line 159
    .line 160
    new-instance v3, Ljava/io/BufferedReader;

    .line 161
    .line 162
    invoke-direct {v3, v5, v0}, Ljava/io/BufferedReader;-><init>(Ljava/io/Reader;I)V

    .line 163
    .line 164
    .line 165
    invoke-static {v3}, Lly3;->a(Ljava/io/Reader;)Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object v0

    .line 169
    goto :goto_0

    .line 170
    :cond_0
    invoke-virtual {p1}, Ljava/net/HttpURLConnection;->getErrorStream()Ljava/io/InputStream;

    .line 171
    .line 172
    .line 173
    move-result-object v3

    .line 174
    if-eqz v3, :cond_1

    .line 175
    .line 176
    sget-object v4, Lr00;->a:Ljava/nio/charset/Charset;

    .line 177
    .line 178
    new-instance v5, Ljava/io/InputStreamReader;

    .line 179
    .line 180
    invoke-direct {v5, v3, v4}, Ljava/io/InputStreamReader;-><init>(Ljava/io/InputStream;Ljava/nio/charset/Charset;)V

    .line 181
    .line 182
    .line 183
    new-instance v3, Ljava/io/BufferedReader;

    .line 184
    .line 185
    invoke-direct {v3, v5, v0}, Ljava/io/BufferedReader;-><init>(Ljava/io/Reader;I)V

    .line 186
    .line 187
    .line 188
    invoke-static {v3}, Lly3;->a(Ljava/io/Reader;)Ljava/lang/String;

    .line 189
    .line 190
    .line 191
    move-result-object v0

    .line 192
    goto :goto_0

    .line 193
    :cond_1
    const-string v0, ""

    .line 194
    .line 195
    :goto_0
    if-eq p0, v2, :cond_2

    .line 196
    .line 197
    new-instance v2, Lorg/telegram/login/TelegramLogin$TokenResult$Error;

    .line 198
    .line 199
    new-instance v3, Ljava/lang/StringBuilder;

    .line 200
    .line 201
    invoke-direct {v3, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 202
    .line 203
    .line 204
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 205
    .line 206
    .line 207
    const-string p0, ": "

    .line 208
    .line 209
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 210
    .line 211
    .line 212
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 213
    .line 214
    .line 215
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 216
    .line 217
    .line 218
    move-result-object p0

    .line 219
    invoke-direct {v2, p0}, Lorg/telegram/login/TelegramLogin$TokenResult$Error;-><init>(Ljava/lang/String;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 220
    .line 221
    .line 222
    invoke-virtual {p1}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 223
    .line 224
    .line 225
    return-object v2

    .line 226
    :cond_2
    :try_start_3
    sget-object p0, Lorg/telegram/login/TelegramLogin;->INSTANCE:Lorg/telegram/login/TelegramLogin;

    .line 227
    .line 228
    invoke-static {p0, v0}, Lorg/telegram/login/TelegramLogin;->access$parseIdToken(Lorg/telegram/login/TelegramLogin;Ljava/lang/String;)Ljava/lang/String;

    .line 229
    .line 230
    .line 231
    move-result-object p0

    .line 232
    if-nez p0, :cond_3

    .line 233
    .line 234
    new-instance p0, Lorg/telegram/login/TelegramLogin$TokenResult$Error;

    .line 235
    .line 236
    const-string v0, "No id_token in response"

    .line 237
    .line 238
    invoke-direct {p0, v0}, Lorg/telegram/login/TelegramLogin$TokenResult$Error;-><init>(Ljava/lang/String;)V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_0
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 239
    .line 240
    .line 241
    invoke-virtual {p1}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 242
    .line 243
    .line 244
    return-object p0

    .line 245
    :cond_3
    :try_start_4
    new-instance v0, Lorg/telegram/login/TelegramLogin$TokenResult$Success;

    .line 246
    .line 247
    invoke-direct {v0, p0}, Lorg/telegram/login/TelegramLogin$TokenResult$Success;-><init>(Ljava/lang/String;)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 248
    .line 249
    .line 250
    goto :goto_1

    .line 251
    :catchall_0
    move-exception p0

    .line 252
    :try_start_5
    throw p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 253
    :catchall_1
    move-exception v1

    .line 254
    :try_start_6
    invoke-static {v0, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 255
    .line 256
    .line 257
    throw v1
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_0
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 258
    :catch_0
    move-exception p0

    .line 259
    :try_start_7
    new-instance v0, Lorg/telegram/login/TelegramLogin$TokenResult$Error;

    .line 260
    .line 261
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 262
    .line 263
    .line 264
    move-result-object p0

    .line 265
    if-nez p0, :cond_4

    .line 266
    .line 267
    const-string p0, "Network error"

    .line 268
    .line 269
    :cond_4
    invoke-direct {v0, p0}, Lorg/telegram/login/TelegramLogin$TokenResult$Error;-><init>(Ljava/lang/String;)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 270
    .line 271
    .line 272
    :goto_1
    invoke-virtual {p1}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 273
    .line 274
    .line 275
    return-object v0

    .line 276
    :catchall_2
    move-exception p0

    .line 277
    invoke-virtual {p1}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 278
    .line 279
    .line 280
    throw p0

    .line 281
    :cond_5
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 282
    .line 283
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 284
    .line 285
    .line 286
    const/4 p0, 0x0

    .line 287
    return-object p0
.end method
