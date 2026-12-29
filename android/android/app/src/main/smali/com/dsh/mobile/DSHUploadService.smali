.class public final Lcom/dsh/mobile/DSHUploadService;
.super Landroid/app/Service;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/DSHUploadService$Companion;
    }
.end annotation


# static fields
.field private static final ACTION_CANCEL:Ljava/lang/String; = "com.dsh.mobile.upload.CANCEL"

.field private static final ACTION_DOWNLOAD_LEASE:Ljava/lang/String; = "com.dsh.mobile.upload.DOWNLOAD_LEASE"

.field private static final ACTION_RELEASE_DOWNLOAD_LEASE:Ljava/lang/String; = "com.dsh.mobile.upload.RELEASE_DOWNLOAD_LEASE"

.field private static final ACTION_START:Ljava/lang/String; = "com.dsh.mobile.upload.START"

.field private static final CHANNEL_ID:Ljava/lang/String; = "dsh-upload-v1"

.field public static final Companion:Lcom/dsh/mobile/DSHUploadService$Companion;

.field private static final EXTRA_DOWNLOAD_ID:Ljava/lang/String; = "downloadId"

.field private static final EXTRA_LABEL:Ljava/lang/String; = "label"

.field private static final EXTRA_REQUEST_ID:Ljava/lang/String; = "requestId"

.field private static final NOTIFICATION_ID:I = 0x44535501

.field private static final POOL_SIZE:I = 0x2

.field private static final client:Loy1;

.field private static final downloadLeases:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private static final jobs:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/UploadJob;",
            ">;"
        }
    .end annotation
.end field

.field private static final pending:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/UploadJob;",
            ">;"
        }
    .end annotation
.end field


# instance fields
.field private volatile foregrounded:Z

.field private final lock:Ljava/lang/Object;

.field private pool:Ljava/util/concurrent/ExecutorService;

.field private running:I


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lcom/dsh/mobile/DSHUploadService$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/DSHUploadService$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/DSHUploadService;->Companion:Lcom/dsh/mobile/DSHUploadService$Companion;

    .line 8
    .line 9
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 10
    .line 11
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 12
    .line 13
    .line 14
    sput-object v0, Lcom/dsh/mobile/DSHUploadService;->pending:Ljava/util/concurrent/ConcurrentHashMap;

    .line 15
    .line 16
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 17
    .line 18
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 19
    .line 20
    .line 21
    sput-object v0, Lcom/dsh/mobile/DSHUploadService;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 22
    .line 23
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 24
    .line 25
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 26
    .line 27
    .line 28
    sput-object v0, Lcom/dsh/mobile/DSHUploadService;->downloadLeases:Ljava/util/concurrent/ConcurrentHashMap;

    .line 29
    .line 30
    new-instance v0, Lny1;

    .line 31
    .line 32
    invoke-direct {v0}, Lny1;-><init>()V

    .line 33
    .line 34
    .line 35
    const-wide/16 v1, 0xa

    .line 36
    .line 37
    sget-object v3, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 38
    .line 39
    invoke-virtual {v0, v1, v2, v3}, Lny1;->b(JLjava/util/concurrent/TimeUnit;)V

    .line 40
    .line 41
    .line 42
    const-wide/16 v1, 0x3c

    .line 43
    .line 44
    invoke-virtual {v0, v1, v2, v3}, Lny1;->f(JLjava/util/concurrent/TimeUnit;)V

    .line 45
    .line 46
    .line 47
    const-wide/16 v1, 0x1e

    .line 48
    .line 49
    invoke-virtual {v0, v1, v2, v3}, Lny1;->c(JLjava/util/concurrent/TimeUnit;)V

    .line 50
    .line 51
    .line 52
    const-wide/16 v1, 0x78

    .line 53
    .line 54
    invoke-virtual {v0, v1, v2, v3}, Lny1;->a(JLjava/util/concurrent/TimeUnit;)V

    .line 55
    .line 56
    .line 57
    const/4 v1, 0x0

    .line 58
    iput-boolean v1, v0, Lny1;->f:Z

    .line 59
    .line 60
    new-instance v1, Loy1;

    .line 61
    .line 62
    invoke-direct {v1, v0}, Loy1;-><init>(Lny1;)V

    .line 63
    .line 64
    .line 65
    sput-object v1, Lcom/dsh/mobile/DSHUploadService;->client:Loy1;

    .line 66
    .line 67
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Landroid/app/Service;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/lang/Object;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/dsh/mobile/DSHUploadService;->lock:Ljava/lang/Object;

    .line 10
    .line 11
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/DSHUploadService;Lcom/dsh/mobile/UploadJob;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/DSHUploadService;->onStartCommand$lambda$5(Lcom/dsh/mobile/DSHUploadService;Lcom/dsh/mobile/UploadJob;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getClient$cp()Loy1;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/DSHUploadService;->client:Loy1;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getDownloadLeases$cp()Ljava/util/concurrent/ConcurrentHashMap;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/DSHUploadService;->downloadLeases:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getJobs$cp()Ljava/util/concurrent/ConcurrentHashMap;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/DSHUploadService;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getPending$cp()Ljava/util/concurrent/ConcurrentHashMap;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/DSHUploadService;->pending:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    return-object v0
.end method

.method private final buildNotification()Landroid/app/Notification;
    .locals 7

    .line 1
    sget-object v0, Lcom/dsh/mobile/DSHUploadService;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {v0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    sget-object v1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 15
    .line 16
    invoke-virtual {v1, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-direct {p0, v1}, Lcom/dsh/mobile/DSHUploadService;->ensureChannel(Landroid/content/Context;)V

    .line 21
    .line 22
    .line 23
    sget v2, Lcom/dsh/mobile/R$string;->transfer_channel_name:I

    .line 24
    .line 25
    invoke-virtual {v1, v2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 33
    .line 34
    .line 35
    move-result v3

    .line 36
    const/4 v4, 0x0

    .line 37
    const/4 v5, 0x1

    .line 38
    if-ne v3, v5, :cond_0

    .line 39
    .line 40
    invoke-interface {v0, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v3

    .line 44
    check-cast v3, Lcom/dsh/mobile/UploadJob;

    .line 45
    .line 46
    invoke-virtual {v3}, Lcom/dsh/mobile/UploadJob;->label()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v3

    .line 50
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 51
    .line 52
    .line 53
    move-result v6

    .line 54
    if-nez v6, :cond_3

    .line 55
    .line 56
    sget v3, Lcom/dsh/mobile/R$string;->upload_title:I

    .line 57
    .line 58
    invoke-virtual {v1, v3}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v3

    .line 62
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    goto :goto_0

    .line 66
    :cond_0
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 67
    .line 68
    .line 69
    move-result v3

    .line 70
    if-le v3, v5, :cond_1

    .line 71
    .line 72
    sget v3, Lcom/dsh/mobile/R$string;->upload_files:I

    .line 73
    .line 74
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 75
    .line 76
    .line 77
    move-result v6

    .line 78
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 79
    .line 80
    .line 81
    move-result-object v6

    .line 82
    filled-new-array {v6}, [Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object v6

    .line 86
    invoke-virtual {v1, v3, v6}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object v3

    .line 90
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 91
    .line 92
    .line 93
    goto :goto_0

    .line 94
    :cond_1
    sget-object v3, Lcom/dsh/mobile/DSHUploadService;->downloadLeases:Ljava/util/concurrent/ConcurrentHashMap;

    .line 95
    .line 96
    invoke-interface {v3}, Ljava/util/Map;->isEmpty()Z

    .line 97
    .line 98
    .line 99
    move-result v6

    .line 100
    if-nez v6, :cond_2

    .line 101
    .line 102
    sget v6, Lcom/dsh/mobile/R$string;->upload_files:I

    .line 103
    .line 104
    invoke-virtual {v3}, Ljava/util/concurrent/ConcurrentHashMap;->size()I

    .line 105
    .line 106
    .line 107
    move-result v3

    .line 108
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 109
    .line 110
    .line 111
    move-result-object v3

    .line 112
    filled-new-array {v3}, [Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object v3

    .line 116
    invoke-virtual {v1, v6, v3}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v3

    .line 120
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 121
    .line 122
    .line 123
    goto :goto_0

    .line 124
    :cond_2
    const-string v3, ""

    .line 125
    .line 126
    :cond_3
    :goto_0
    new-instance v1, Lvw1;

    .line 127
    .line 128
    const-string v6, "dsh-upload-v1"

    .line 129
    .line 130
    invoke-direct {v1, p0, v6}, Lvw1;-><init>(Landroid/content/Context;Ljava/lang/String;)V

    .line 131
    .line 132
    .line 133
    invoke-static {v2}, Lvw1;->b(Ljava/lang/String;)Ljava/lang/CharSequence;

    .line 134
    .line 135
    .line 136
    move-result-object p0

    .line 137
    iput-object p0, v1, Lvw1;->e:Ljava/lang/CharSequence;

    .line 138
    .line 139
    invoke-static {v3}, Lvw1;->b(Ljava/lang/String;)Ljava/lang/CharSequence;

    .line 140
    .line 141
    .line 142
    move-result-object p0

    .line 143
    iput-object p0, v1, Lvw1;->f:Ljava/lang/CharSequence;

    .line 144
    .line 145
    sget p0, Lcom/dsh/mobile/R$drawable;->ic_stat_task:I

    .line 146
    .line 147
    iget-object v2, v1, Lvw1;->s:Landroid/app/Notification;

    .line 148
    .line 149
    iput p0, v2, Landroid/app/Notification;->icon:I

    .line 150
    .line 151
    const/4 p0, 0x2

    .line 152
    invoke-virtual {v1, p0}, Lvw1;->c(I)V

    .line 153
    .line 154
    .line 155
    const/16 p0, 0x8

    .line 156
    .line 157
    invoke-virtual {v1, p0}, Lvw1;->c(I)V

    .line 158
    .line 159
    .line 160
    const/4 p0, -0x1

    .line 161
    iput p0, v1, Lvw1;->h:I

    .line 162
    .line 163
    const-string v2, "progress"

    .line 164
    .line 165
    iput-object v2, v1, Lvw1;->o:Ljava/lang/String;

    .line 166
    .line 167
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 168
    .line 169
    .line 170
    move-result-object v0

    .line 171
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 172
    .line 173
    .line 174
    move-result v2

    .line 175
    if-nez v2, :cond_4

    .line 176
    .line 177
    const/4 v0, 0x0

    .line 178
    goto :goto_2

    .line 179
    :cond_4
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 180
    .line 181
    .line 182
    move-result-object v2

    .line 183
    check-cast v2, Lcom/dsh/mobile/UploadJob;

    .line 184
    .line 185
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob;->percent()I

    .line 186
    .line 187
    .line 188
    move-result v2

    .line 189
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 190
    .line 191
    .line 192
    move-result-object v2

    .line 193
    :cond_5
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 194
    .line 195
    .line 196
    move-result v3

    .line 197
    if-eqz v3, :cond_6

    .line 198
    .line 199
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 200
    .line 201
    .line 202
    move-result-object v3

    .line 203
    check-cast v3, Lcom/dsh/mobile/UploadJob;

    .line 204
    .line 205
    invoke-virtual {v3}, Lcom/dsh/mobile/UploadJob;->percent()I

    .line 206
    .line 207
    .line 208
    move-result v3

    .line 209
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 210
    .line 211
    .line 212
    move-result-object v3

    .line 213
    invoke-virtual {v2, v3}, Ljava/lang/Integer;->compareTo(Ljava/lang/Object;)I

    .line 214
    .line 215
    .line 216
    move-result v6

    .line 217
    if-gez v6, :cond_5

    .line 218
    .line 219
    move-object v2, v3

    .line 220
    goto :goto_1

    .line 221
    :cond_6
    move-object v0, v2

    .line 222
    :goto_2
    if-eqz v0, :cond_7

    .line 223
    .line 224
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 225
    .line 226
    .line 227
    move-result p0

    .line 228
    :cond_7
    if-ltz p0, :cond_8

    .line 229
    .line 230
    const/16 v0, 0x65

    .line 231
    .line 232
    if-ge p0, v0, :cond_8

    .line 233
    .line 234
    const/16 v0, 0x64

    .line 235
    .line 236
    iput-byte v0, v1, Lvw1;->k:B

    .line 237
    .line 238
    iput p0, v1, Lvw1;->l:I

    .line 239
    .line 240
    iput-boolean v4, v1, Lvw1;->m:Z

    .line 241
    .line 242
    goto :goto_3

    .line 243
    :cond_8
    iput-byte v4, v1, Lvw1;->k:B

    .line 244
    .line 245
    iput v4, v1, Lvw1;->l:I

    .line 246
    .line 247
    iput-boolean v5, v1, Lvw1;->m:Z

    .line 248
    .line 249
    :goto_3
    invoke-virtual {v1}, Lvw1;->a()Landroid/app/Notification;

    .line 250
    .line 251
    .line 252
    move-result-object p0

    .line 253
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 254
    .line 255
    .line 256
    return-object p0
.end method

.method private final cancelJob(Ljava/lang/String;)V
    .locals 13

    .line 1
    sget-object p0, Lcom/dsh/mobile/DSHUploadService;->pending:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/dsh/mobile/UploadJob;

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    sget-object v0, Lcom/dsh/mobile/DSHUploadModule;->Companion:Lcom/dsh/mobile/DSHUploadModule$Companion;

    .line 12
    .line 13
    const/16 v11, 0x1f0

    .line 14
    .line 15
    const/4 v12, 0x0

    .line 16
    const/4 v2, 0x0

    .line 17
    const-string v3, "cancelled"

    .line 18
    .line 19
    const-string v4, "\u5df2\u53d6\u6d88"

    .line 20
    .line 21
    const/4 v5, 0x0

    .line 22
    const/4 v6, 0x0

    .line 23
    const/4 v7, 0x0

    .line 24
    const-wide/16 v8, 0x0

    .line 25
    .line 26
    const/4 v10, 0x0

    .line 27
    move-object v1, p1

    .line 28
    invoke-static/range {v0 .. v12}, Lcom/dsh/mobile/DSHUploadModule$Companion;->emitFinished$com_dsh_mobile_app_directRelease$default(Lcom/dsh/mobile/DSHUploadModule$Companion;Ljava/lang/String;ZLjava/lang/String;Ljava/lang/String;Ljava/lang/Integer;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;ILjava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :cond_0
    move-object v1, p1

    .line 33
    sget-object p0, Lcom/dsh/mobile/DSHUploadService;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 34
    .line 35
    invoke-virtual {p0, v1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    check-cast p0, Lcom/dsh/mobile/UploadJob;

    .line 40
    .line 41
    if-eqz p0, :cond_1

    .line 42
    .line 43
    invoke-virtual {p0}, Lcom/dsh/mobile/UploadJob;->cancel()V

    .line 44
    .line 45
    .line 46
    :cond_1
    return-void
.end method

.method private final ensureChannel(Landroid/content/Context;)V
    .locals 4

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1a

    .line 4
    .line 5
    if-ge v0, v1, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    const-string v0, "notification"

    .line 9
    .line 10
    invoke-virtual {p0, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    check-cast p0, Landroid/app/NotificationManager;

    .line 18
    .line 19
    invoke-static {}, Lcr;->j()V

    .line 20
    .line 21
    .line 22
    sget v0, Lcom/dsh/mobile/R$string;->transfer_channel_name:I

    .line 23
    .line 24
    invoke-virtual {p1, v0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    new-instance v1, Landroid/app/NotificationChannel;

    .line 29
    .line 30
    const-string v2, "dsh-upload-v1"

    .line 31
    .line 32
    const/4 v3, 0x2

    .line 33
    invoke-direct {v1, v2, v0, v3}, Landroid/app/NotificationChannel;-><init>(Ljava/lang/String;Ljava/lang/CharSequence;I)V

    .line 34
    .line 35
    .line 36
    sget v0, Lcom/dsh/mobile/R$string;->upload_channel_description:I

    .line 37
    .line 38
    invoke-virtual {p1, v0}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    invoke-virtual {v1, p1}, Landroid/app/NotificationChannel;->setDescription(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    const/4 p1, 0x0

    .line 46
    invoke-virtual {v1, p1, p1}, Landroid/app/NotificationChannel;->setSound(Landroid/net/Uri;Landroid/media/AudioAttributes;)V

    .line 47
    .line 48
    .line 49
    const/4 p1, 0x0

    .line 50
    invoke-virtual {v1, p1}, Landroid/app/NotificationChannel;->enableVibration(Z)V

    .line 51
    .line 52
    .line 53
    invoke-virtual {v1, p1}, Landroid/app/NotificationChannel;->setShowBadge(Z)V

    .line 54
    .line 55
    .line 56
    invoke-virtual {p0, v1}, Landroid/app/NotificationManager;->createNotificationChannel(Landroid/app/NotificationChannel;)V

    .line 57
    .line 58
    .line 59
    return-void
.end method

.method public static synthetic ensureChannel$default(Lcom/dsh/mobile/DSHUploadService;Landroid/content/Context;ILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p2, p2, 0x1

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    sget-object p1, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 6
    .line 7
    invoke-virtual {p1, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    :cond_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHUploadService;->ensureChannel(Landroid/content/Context;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method private final ensureForeground()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/DSHUploadService;->foregrounded:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->startForegroundCompat()Z

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method private static final onStartCommand$lambda$5(Lcom/dsh/mobile/DSHUploadService;Lcom/dsh/mobile/UploadJob;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHUploadService;->runJob(Lcom/dsh/mobile/UploadJob;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final runJob(Lcom/dsh/mobile/UploadJob;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->updateNotification()V

    .line 2
    .line 3
    .line 4
    :try_start_0
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadJob;->run()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/dsh/mobile/DSHUploadService;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 8
    .line 9
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadJob;->getRequestId()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    iget-object p1, p0, Lcom/dsh/mobile/DSHUploadService;->lock:Ljava/lang/Object;

    .line 17
    .line 18
    monitor-enter p1

    .line 19
    :try_start_1
    iget v0, p0, Lcom/dsh/mobile/DSHUploadService;->running:I

    .line 20
    .line 21
    add-int/lit8 v0, v0, -0x1

    .line 22
    .line 23
    iput v0, p0, Lcom/dsh/mobile/DSHUploadService;->running:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 24
    .line 25
    monitor-exit p1

    .line 26
    if-gtz v0, :cond_0

    .line 27
    .line 28
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->stopForegroundCompat()V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p0}, Landroid/app/Service;->stopSelf()V

    .line 32
    .line 33
    .line 34
    return-void

    .line 35
    :cond_0
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->updateNotification()V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :catchall_0
    :try_start_2
    const-string v0, "network"

    .line 40
    .line 41
    const-string v1, "\u4e0a\u4f20\u7ebf\u7a0b\u5f02\u5e38\u7ed3\u675f"

    .line 42
    .line 43
    invoke-virtual {p1, v0, v1}, Lcom/dsh/mobile/UploadJob;->fail(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 44
    .line 45
    .line 46
    sget-object v0, Lcom/dsh/mobile/DSHUploadService;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 47
    .line 48
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadJob;->getRequestId()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    iget-object p1, p0, Lcom/dsh/mobile/DSHUploadService;->lock:Ljava/lang/Object;

    .line 56
    .line 57
    monitor-enter p1

    .line 58
    :try_start_3
    iget v0, p0, Lcom/dsh/mobile/DSHUploadService;->running:I

    .line 59
    .line 60
    add-int/lit8 v0, v0, -0x1

    .line 61
    .line 62
    iput v0, p0, Lcom/dsh/mobile/DSHUploadService;->running:I

    .line 63
    .line 64
    iget v0, p0, Lcom/dsh/mobile/DSHUploadService;->running:I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 65
    .line 66
    monitor-exit p1

    .line 67
    if-gtz v0, :cond_1

    .line 68
    .line 69
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->stopForegroundCompat()V

    .line 70
    .line 71
    .line 72
    invoke-virtual {p0}, Landroid/app/Service;->stopSelf()V

    .line 73
    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_1
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->updateNotification()V

    .line 77
    .line 78
    .line 79
    :goto_0
    return-void

    .line 80
    :catchall_1
    move-exception v0

    .line 81
    sget-object v1, Lcom/dsh/mobile/DSHUploadService;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 82
    .line 83
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadJob;->getRequestId()Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object p1

    .line 87
    invoke-virtual {v1, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 88
    .line 89
    .line 90
    iget-object p1, p0, Lcom/dsh/mobile/DSHUploadService;->lock:Ljava/lang/Object;

    .line 91
    .line 92
    monitor-enter p1

    .line 93
    :try_start_4
    iget v1, p0, Lcom/dsh/mobile/DSHUploadService;->running:I

    .line 94
    .line 95
    add-int/lit8 v1, v1, -0x1

    .line 96
    .line 97
    iput v1, p0, Lcom/dsh/mobile/DSHUploadService;->running:I
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 98
    .line 99
    monitor-exit p1

    .line 100
    if-gtz v1, :cond_2

    .line 101
    .line 102
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->stopForegroundCompat()V

    .line 103
    .line 104
    .line 105
    invoke-virtual {p0}, Landroid/app/Service;->stopSelf()V

    .line 106
    .line 107
    .line 108
    goto :goto_1

    .line 109
    :cond_2
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->updateNotification()V

    .line 110
    .line 111
    .line 112
    :goto_1
    throw v0

    .line 113
    :catchall_2
    move-exception p0

    .line 114
    monitor-exit p1

    .line 115
    throw p0
.end method

.method private final startForegroundCompat()Z
    .locals 5

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    new-instance v1, Lvw1;

    .line 3
    .line 4
    const-string v2, "dsh-upload-v1"

    .line 5
    .line 6
    invoke-direct {v1, p0, v2}, Lvw1;-><init>(Landroid/content/Context;Ljava/lang/String;)V

    .line 7
    .line 8
    .line 9
    sget-object v2, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 10
    .line 11
    invoke-virtual {v2, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    sget v3, Lcom/dsh/mobile/R$string;->transfer_channel_name:I

    .line 16
    .line 17
    invoke-virtual {v2, v3}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    invoke-static {v2}, Lvw1;->b(Ljava/lang/String;)Ljava/lang/CharSequence;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    iput-object v2, v1, Lvw1;->e:Ljava/lang/CharSequence;

    .line 26
    .line 27
    sget v2, Lcom/dsh/mobile/R$drawable;->ic_stat_task:I

    .line 28
    .line 29
    iget-object v3, v1, Lvw1;->s:Landroid/app/Notification;

    .line 30
    .line 31
    iput v2, v3, Landroid/app/Notification;->icon:I

    .line 32
    .line 33
    const/4 v2, 0x2

    .line 34
    invoke-virtual {v1, v2}, Lvw1;->c(I)V

    .line 35
    .line 36
    .line 37
    const/16 v2, 0x8

    .line 38
    .line 39
    invoke-virtual {v1, v2}, Lvw1;->c(I)V

    .line 40
    .line 41
    .line 42
    const/4 v2, -0x1

    .line 43
    iput v2, v1, Lvw1;->h:I

    .line 44
    .line 45
    iput-byte v0, v1, Lvw1;->k:B

    .line 46
    .line 47
    iput v0, v1, Lvw1;->l:I

    .line 48
    .line 49
    const/4 v2, 0x1

    .line 50
    iput-boolean v2, v1, Lvw1;->m:Z

    .line 51
    .line 52
    invoke-virtual {v1}, Lvw1;->a()Landroid/app/Notification;

    .line 53
    .line 54
    .line 55
    move-result-object v1

    .line 56
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 57
    .line 58
    .line 59
    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 60
    .line 61
    const/16 v4, 0x1d

    .line 62
    .line 63
    if-lt v3, v4, :cond_0

    .line 64
    .line 65
    invoke-static {p0, v1}, Lmj;->r(Lcom/dsh/mobile/DSHUploadService;Landroid/app/Notification;)V

    .line 66
    .line 67
    .line 68
    goto :goto_0

    .line 69
    :cond_0
    const v3, 0x44535501

    .line 70
    .line 71
    .line 72
    invoke-virtual {p0, v3, v1}, Landroid/app/Service;->startForeground(ILandroid/app/Notification;)V

    .line 73
    .line 74
    .line 75
    :goto_0
    iput-boolean v2, p0, Lcom/dsh/mobile/DSHUploadService;->foregrounded:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 76
    .line 77
    return v2

    .line 78
    :catchall_0
    iput-boolean v0, p0, Lcom/dsh/mobile/DSHUploadService;->foregrounded:Z

    .line 79
    .line 80
    return v0
.end method

.method private final stopForegroundCompat()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-virtual {p0, v0}, Landroid/app/Service;->stopForeground(I)V

    .line 3
    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    iput-boolean v0, p0, Lcom/dsh/mobile/DSHUploadService;->foregrounded:Z

    .line 7
    .line 8
    return-void
.end method

.method private final updateNotification()V
    .locals 2

    .line 1
    :try_start_0
    const-string v0, "notification"

    .line 2
    .line 3
    invoke-virtual {p0, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast v0, Landroid/app/NotificationManager;

    .line 11
    .line 12
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->buildNotification()Landroid/app/Notification;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    const v1, 0x44535501

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0, v1, p0}, Landroid/app/NotificationManager;->notify(ILandroid/app/Notification;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 20
    .line 21
    .line 22
    :catchall_0
    return-void
.end method


# virtual methods
.method public onBind(Landroid/content/Intent;)Landroid/os/IBinder;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public onCreate()V
    .locals 2

    .line 1
    invoke-super {p0}, Landroid/app/Service;->onCreate()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    const/4 v1, 0x1

    .line 6
    invoke-static {p0, v0, v1, v0}, Lcom/dsh/mobile/DSHUploadService;->ensureChannel$default(Lcom/dsh/mobile/DSHUploadService;Landroid/content/Context;ILjava/lang/Object;)V

    .line 7
    .line 8
    .line 9
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->startForegroundCompat()Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    invoke-virtual {p0}, Landroid/app/Service;->stopSelf()V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    const/4 v0, 0x2

    .line 20
    invoke-static {v0}, Ljava/util/concurrent/Executors;->newFixedThreadPool(I)Ljava/util/concurrent/ExecutorService;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    iput-object v0, p0, Lcom/dsh/mobile/DSHUploadService;->pool:Ljava/util/concurrent/ExecutorService;

    .line 28
    .line 29
    return-void
.end method

.method public onDestroy()V
    .locals 10

    .line 1
    sget-object v0, Lcom/dsh/mobile/DSHUploadService;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {v1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 15
    .line 16
    .line 17
    sget-object v0, Lcom/dsh/mobile/DSHUploadService;->pending:Ljava/util/concurrent/ConcurrentHashMap;

    .line 18
    .line 19
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 20
    .line 21
    .line 22
    sget-object v0, Lcom/dsh/mobile/DSHUploadService;->downloadLeases:Ljava/util/concurrent/ConcurrentHashMap;

    .line 23
    .line 24
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 25
    .line 26
    .line 27
    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 32
    .line 33
    .line 34
    move-result v1

    .line 35
    if-eqz v1, :cond_0

    .line 36
    .line 37
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v1

    .line 41
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    check-cast v1, Lcom/dsh/mobile/UploadJob;

    .line 45
    .line 46
    new-instance v2, Lcom/dsh/mobile/UploadFailure;

    .line 47
    .line 48
    const/16 v8, 0x18

    .line 49
    .line 50
    const/4 v9, 0x0

    .line 51
    const-string v3, "cancelled"

    .line 52
    .line 53
    const-string v4, "\u540e\u53f0\u4e0a\u4f20\u670d\u52a1\u5df2\u505c\u6b62"

    .line 54
    .line 55
    const/4 v5, 0x0

    .line 56
    const/4 v6, 0x0

    .line 57
    const/4 v7, 0x0

    .line 58
    invoke-direct/range {v2 .. v9}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {v1, v2}, Lcom/dsh/mobile/UploadJob;->abort(Lcom/dsh/mobile/UploadFailure;)V

    .line 62
    .line 63
    .line 64
    goto :goto_0

    .line 65
    :cond_0
    sget-object v0, Lcom/dsh/mobile/DownloaderModule;->Companion:Lcom/dsh/mobile/DownloaderModule$Companion;

    .line 66
    .line 67
    invoke-virtual {v0}, Lcom/dsh/mobile/DownloaderModule$Companion;->abortAllForQuota$com_dsh_mobile_app_directRelease()V

    .line 68
    .line 69
    .line 70
    iget-object v0, p0, Lcom/dsh/mobile/DSHUploadService;->pool:Ljava/util/concurrent/ExecutorService;

    .line 71
    .line 72
    if-eqz v0, :cond_2

    .line 73
    .line 74
    if-eqz v0, :cond_1

    .line 75
    .line 76
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 77
    .line 78
    .line 79
    goto :goto_1

    .line 80
    :cond_1
    const-string p0, "pool"

    .line 81
    .line 82
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 83
    .line 84
    .line 85
    const/4 p0, 0x0

    .line 86
    throw p0

    .line 87
    :cond_2
    :goto_1
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->stopForegroundCompat()V

    .line 88
    .line 89
    .line 90
    invoke-super {p0}, Landroid/app/Service;->onDestroy()V

    .line 91
    .line 92
    .line 93
    return-void
.end method

.method public onStartCommand(Landroid/content/Intent;II)I
    .locals 4

    .line 1
    const/4 p2, 0x0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    move-object v0, p2

    .line 10
    :goto_0
    const/4 v1, 0x2

    .line 11
    if-eqz v0, :cond_c

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    const/4 v3, 0x1

    .line 18
    sparse-switch v2, :sswitch_data_0

    .line 19
    .line 20
    .line 21
    goto/16 :goto_3

    .line 22
    .line 23
    :sswitch_0
    const-string p2, "com.dsh.mobile.upload.RELEASE_DOWNLOAD_LEASE"

    .line 24
    .line 25
    invoke-virtual {v0, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result p2

    .line 29
    if-eqz p2, :cond_c

    .line 30
    .line 31
    const-string p2, "downloadId"

    .line 32
    .line 33
    invoke-virtual {p1, p2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    if-nez p1, :cond_1

    .line 38
    .line 39
    const-string p1, ""

    .line 40
    .line 41
    :cond_1
    invoke-static {p1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 42
    .line 43
    .line 44
    move-result p2

    .line 45
    if-nez p2, :cond_2

    .line 46
    .line 47
    sget-object p2, Lcom/dsh/mobile/DSHUploadService;->downloadLeases:Ljava/util/concurrent/ConcurrentHashMap;

    .line 48
    .line 49
    invoke-virtual {p2, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    if-eqz p1, :cond_2

    .line 54
    .line 55
    move p1, v3

    .line 56
    goto :goto_1

    .line 57
    :cond_2
    const/4 p1, 0x0

    .line 58
    :goto_1
    iget-object p2, p0, Lcom/dsh/mobile/DSHUploadService;->lock:Ljava/lang/Object;

    .line 59
    .line 60
    monitor-enter p2

    .line 61
    if-eqz p1, :cond_3

    .line 62
    .line 63
    :try_start_0
    iget p1, p0, Lcom/dsh/mobile/DSHUploadService;->running:I

    .line 64
    .line 65
    sub-int/2addr p1, v3

    .line 66
    iput p1, p0, Lcom/dsh/mobile/DSHUploadService;->running:I

    .line 67
    .line 68
    :cond_3
    iget p1, p0, Lcom/dsh/mobile/DSHUploadService;->running:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 69
    .line 70
    monitor-exit p2

    .line 71
    if-gtz p1, :cond_4

    .line 72
    .line 73
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->stopForegroundCompat()V

    .line 74
    .line 75
    .line 76
    invoke-virtual {p0, p3}, Landroid/app/Service;->stopSelfResult(I)Z

    .line 77
    .line 78
    .line 79
    return v1

    .line 80
    :cond_4
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->updateNotification()V

    .line 81
    .line 82
    .line 83
    return v1

    .line 84
    :catchall_0
    move-exception p0

    .line 85
    monitor-exit p2

    .line 86
    throw p0

    .line 87
    :sswitch_1
    const-string p2, "com.dsh.mobile.upload.DOWNLOAD_LEASE"

    .line 88
    .line 89
    invoke-virtual {v0, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 90
    .line 91
    .line 92
    move-result p2

    .line 93
    if-eqz p2, :cond_c

    .line 94
    .line 95
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->ensureForeground()V

    .line 96
    .line 97
    .line 98
    const-string p2, "downloadId"

    .line 99
    .line 100
    invoke-virtual {p1, p2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object p2

    .line 104
    if-nez p2, :cond_5

    .line 105
    .line 106
    const-string p2, ""

    .line 107
    .line 108
    :cond_5
    invoke-static {p2}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 109
    .line 110
    .line 111
    move-result p3

    .line 112
    if-nez p3, :cond_c

    .line 113
    .line 114
    sget-object p3, Lcom/dsh/mobile/DSHUploadService;->downloadLeases:Ljava/util/concurrent/ConcurrentHashMap;

    .line 115
    .line 116
    const-string v0, "label"

    .line 117
    .line 118
    invoke-virtual {p1, v0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object p1

    .line 122
    if-nez p1, :cond_6

    .line 123
    .line 124
    const-string p1, ""

    .line 125
    .line 126
    :cond_6
    invoke-virtual {p3, p2, p1}, Ljava/util/concurrent/ConcurrentHashMap;->putIfAbsent(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 127
    .line 128
    .line 129
    move-result-object p1

    .line 130
    if-nez p1, :cond_c

    .line 131
    .line 132
    iget-object p1, p0, Lcom/dsh/mobile/DSHUploadService;->lock:Ljava/lang/Object;

    .line 133
    .line 134
    monitor-enter p1

    .line 135
    :try_start_1
    iget p2, p0, Lcom/dsh/mobile/DSHUploadService;->running:I

    .line 136
    .line 137
    add-int/2addr p2, v3

    .line 138
    iput p2, p0, Lcom/dsh/mobile/DSHUploadService;->running:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 139
    .line 140
    monitor-exit p1

    .line 141
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->updateNotification()V

    .line 142
    .line 143
    .line 144
    return v1

    .line 145
    :catchall_1
    move-exception p0

    .line 146
    monitor-exit p1

    .line 147
    throw p0

    .line 148
    :sswitch_2
    const-string p2, "com.dsh.mobile.upload.CANCEL"

    .line 149
    .line 150
    invoke-virtual {v0, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 151
    .line 152
    .line 153
    move-result p2

    .line 154
    if-eqz p2, :cond_c

    .line 155
    .line 156
    const-string p2, "requestId"

    .line 157
    .line 158
    invoke-virtual {p1, p2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 159
    .line 160
    .line 161
    move-result-object p1

    .line 162
    if-eqz p1, :cond_c

    .line 163
    .line 164
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHUploadService;->cancelJob(Ljava/lang/String;)V

    .line 165
    .line 166
    .line 167
    return v1

    .line 168
    :sswitch_3
    const-string v2, "com.dsh.mobile.upload.START"

    .line 169
    .line 170
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 171
    .line 172
    .line 173
    move-result v0

    .line 174
    if-eqz v0, :cond_c

    .line 175
    .line 176
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->ensureForeground()V

    .line 177
    .line 178
    .line 179
    iget-object v0, p0, Lcom/dsh/mobile/DSHUploadService;->pool:Ljava/util/concurrent/ExecutorService;

    .line 180
    .line 181
    if-nez v0, :cond_8

    .line 182
    .line 183
    const-string p2, "requestId"

    .line 184
    .line 185
    invoke-virtual {p1, p2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 186
    .line 187
    .line 188
    move-result-object p1

    .line 189
    if-eqz p1, :cond_7

    .line 190
    .line 191
    sget-object p2, Lcom/dsh/mobile/DSHUploadService;->pending:Ljava/util/concurrent/ConcurrentHashMap;

    .line 192
    .line 193
    invoke-virtual {p2, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 194
    .line 195
    .line 196
    move-result-object p1

    .line 197
    check-cast p1, Lcom/dsh/mobile/UploadJob;

    .line 198
    .line 199
    :cond_7
    invoke-virtual {p0, p3}, Landroid/app/Service;->stopSelfResult(I)Z

    .line 200
    .line 201
    .line 202
    return v1

    .line 203
    :cond_8
    const-string v0, "requestId"

    .line 204
    .line 205
    invoke-virtual {p1, v0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 206
    .line 207
    .line 208
    move-result-object p1

    .line 209
    if-eqz p1, :cond_9

    .line 210
    .line 211
    sget-object v0, Lcom/dsh/mobile/DSHUploadService;->pending:Ljava/util/concurrent/ConcurrentHashMap;

    .line 212
    .line 213
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 214
    .line 215
    .line 216
    move-result-object v0

    .line 217
    check-cast v0, Lcom/dsh/mobile/UploadJob;

    .line 218
    .line 219
    goto :goto_2

    .line 220
    :cond_9
    move-object v0, p2

    .line 221
    :goto_2
    if-nez v0, :cond_a

    .line 222
    .line 223
    iget p1, p0, Lcom/dsh/mobile/DSHUploadService;->running:I

    .line 224
    .line 225
    if-nez p1, :cond_c

    .line 226
    .line 227
    invoke-virtual {p0, p3}, Landroid/app/Service;->stopSelfResult(I)Z

    .line 228
    .line 229
    .line 230
    return v1

    .line 231
    :cond_a
    sget-object p3, Lcom/dsh/mobile/DSHUploadService;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 232
    .line 233
    invoke-interface {p3, p1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 234
    .line 235
    .line 236
    iget-object p1, p0, Lcom/dsh/mobile/DSHUploadService;->lock:Ljava/lang/Object;

    .line 237
    .line 238
    monitor-enter p1

    .line 239
    :try_start_2
    iget p3, p0, Lcom/dsh/mobile/DSHUploadService;->running:I

    .line 240
    .line 241
    add-int/2addr p3, v3

    .line 242
    iput p3, p0, Lcom/dsh/mobile/DSHUploadService;->running:I
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 243
    .line 244
    monitor-exit p1

    .line 245
    iget-object p1, p0, Lcom/dsh/mobile/DSHUploadService;->pool:Ljava/util/concurrent/ExecutorService;

    .line 246
    .line 247
    if-eqz p1, :cond_b

    .line 248
    .line 249
    new-instance p2, Lv5;

    .line 250
    .line 251
    const/16 p3, 0xf

    .line 252
    .line 253
    invoke-direct {p2, p0, v0, p3}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 254
    .line 255
    .line 256
    invoke-interface {p1, p2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 257
    .line 258
    .line 259
    return v1

    .line 260
    :cond_b
    const-string p0, "pool"

    .line 261
    .line 262
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 263
    .line 264
    .line 265
    throw p2

    .line 266
    :catchall_2
    move-exception p0

    .line 267
    monitor-exit p1

    .line 268
    throw p0

    .line 269
    :cond_c
    :goto_3
    return v1

    .line 270
    nop

    .line 271
    :sswitch_data_0
    .sparse-switch
        0x1cbba2bf -> :sswitch_3
        0x5e651b9d -> :sswitch_2
        0x65bc11e6 -> :sswitch_1
        0x6d73ce3e -> :sswitch_0
    .end sparse-switch
.end method

.method public onTimeout(II)V
    .locals 8

    .line 1
    sget-object p1, Lcom/dsh/mobile/DSHUploadService;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 4
    .line 5
    .line 6
    move-result-object p2

    .line 7
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {p2}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object p2

    .line 14
    invoke-virtual {p1}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 15
    .line 16
    .line 17
    sget-object p1, Lcom/dsh/mobile/DSHUploadService;->downloadLeases:Ljava/util/concurrent/ConcurrentHashMap;

    .line 18
    .line 19
    invoke-virtual {p1}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 20
    .line 21
    .line 22
    sget-object p1, Lcom/dsh/mobile/DownloaderModule;->Companion:Lcom/dsh/mobile/DownloaderModule$Companion;

    .line 23
    .line 24
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Companion;->abortAllForQuota$com_dsh_mobile_app_directRelease()V

    .line 25
    .line 26
    .line 27
    iget-object p1, p0, Lcom/dsh/mobile/DSHUploadService;->lock:Ljava/lang/Object;

    .line 28
    .line 29
    monitor-enter p1

    .line 30
    const/4 v0, 0x0

    .line 31
    :try_start_0
    iput v0, p0, Lcom/dsh/mobile/DSHUploadService;->running:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 32
    .line 33
    monitor-exit p1

    .line 34
    invoke-interface {p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 39
    .line 40
    .line 41
    move-result p2

    .line 42
    if-eqz p2, :cond_0

    .line 43
    .line 44
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object p2

    .line 48
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 49
    .line 50
    .line 51
    check-cast p2, Lcom/dsh/mobile/UploadJob;

    .line 52
    .line 53
    new-instance v0, Lcom/dsh/mobile/UploadFailure;

    .line 54
    .line 55
    const-string v1, "timeout"

    .line 56
    .line 57
    const-string v2, "\u7cfb\u7edf\u6536\u56de\u4e86\u540e\u53f0\u4e0a\u4f20\u989d\u5ea6"

    .line 58
    .line 59
    const/16 v6, 0x18

    .line 60
    .line 61
    const/4 v7, 0x0

    .line 62
    const/4 v3, 0x1

    .line 63
    const/4 v4, 0x0

    .line 64
    const/4 v5, 0x0

    .line 65
    invoke-direct/range {v0 .. v7}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {p2, v0}, Lcom/dsh/mobile/UploadJob;->abort(Lcom/dsh/mobile/UploadFailure;)V

    .line 69
    .line 70
    .line 71
    const-string v0, "timeout"

    .line 72
    .line 73
    const-string v1, "\u7cfb\u7edf\u6536\u56de\u4e86\u540e\u53f0\u4e0a\u4f20\u989d\u5ea6"

    .line 74
    .line 75
    invoke-virtual {p2, v0, v1}, Lcom/dsh/mobile/UploadJob;->fail(Ljava/lang/String;Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_0
    invoke-direct {p0}, Lcom/dsh/mobile/DSHUploadService;->stopForegroundCompat()V

    .line 80
    .line 81
    .line 82
    invoke-virtual {p0}, Landroid/app/Service;->stopSelf()V

    .line 83
    .line 84
    .line 85
    return-void

    .line 86
    :catchall_0
    move-exception v0

    .line 87
    move-object p0, v0

    .line 88
    monitor-exit p1

    .line 89
    throw p0
.end method
