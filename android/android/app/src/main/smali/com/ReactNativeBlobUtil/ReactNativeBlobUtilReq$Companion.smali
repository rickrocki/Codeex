.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$CompletedDownload;,
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;
    }
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final applyTimeouts$com_dsh_mobile_react_native_blob_util_release(Lny1;JZ)Lny1;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-wide/16 v0, 0x0

    .line 5
    .line 6
    cmp-long p0, p2, v0

    .line 7
    .line 8
    sget-object v2, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 9
    .line 10
    if-ltz p0, :cond_0

    .line 11
    .line 12
    invoke-virtual {p1, p2, p3, v2}, Lny1;->b(JLjava/util/concurrent/TimeUnit;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p1, p2, p3, v2}, Lny1;->f(JLjava/util/concurrent/TimeUnit;)V

    .line 16
    .line 17
    .line 18
    :cond_0
    if-eqz p4, :cond_1

    .line 19
    .line 20
    invoke-virtual {p1, v0, v1, v2}, Lny1;->c(JLjava/util/concurrent/TimeUnit;)V

    .line 21
    .line 22
    .line 23
    return-object p1

    .line 24
    :cond_1
    if-ltz p0, :cond_2

    .line 25
    .line 26
    invoke-virtual {p1, p2, p3, v2}, Lny1;->c(JLjava/util/concurrent/TimeUnit;)V

    .line 27
    .line 28
    .line 29
    :cond_2
    return-object p1
.end method

.method public final cancelTask(Ljava/lang/String;)V
    .locals 4

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    sget-object p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;

    .line 4
    .line 5
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 6
    .line 7
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-virtual {v0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0, v0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->cancel(Landroid/content/Context;Ljava/lang/String;)Z

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    if-nez p0, :cond_3

    .line 23
    .line 24
    :cond_0
    sget-object p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskTable:Ljava/util/HashMap;

    .line 25
    .line 26
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    check-cast v0, Lvm;

    .line 31
    .line 32
    if-eqz v0, :cond_1

    .line 33
    .line 34
    check-cast v0, Ljb2;

    .line 35
    .line 36
    invoke-virtual {v0}, Ljb2;->c()V

    .line 37
    .line 38
    .line 39
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    :cond_1
    sget-object p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->androidDownloadManagerTaskTable:Ljava/util/HashMap;

    .line 43
    .line 44
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    if-eqz v0, :cond_2

    .line 49
    .line 50
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    check-cast p0, Ljava/lang/Number;

    .line 58
    .line 59
    invoke-virtual {p0}, Ljava/lang/Number;->longValue()J

    .line 60
    .line 61
    .line 62
    move-result-wide v0

    .line 63
    sget-object p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 64
    .line 65
    invoke-virtual {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    invoke-virtual {p0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    const-string v2, "download"

    .line 74
    .line 75
    invoke-virtual {p0, v2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 80
    .line 81
    .line 82
    check-cast p0, Landroid/app/DownloadManager;

    .line 83
    .line 84
    const/4 v2, 0x1

    .line 85
    new-array v2, v2, [J

    .line 86
    .line 87
    const/4 v3, 0x0

    .line 88
    aput-wide v0, v2, v3

    .line 89
    .line 90
    invoke-virtual {p0, v2}, Landroid/app/DownloadManager;->remove([J)I

    .line 91
    .line 92
    .line 93
    :cond_2
    invoke-static {}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$getDownloadManagerRequests$cp()Ljava/util/Map;

    .line 94
    .line 95
    .line 96
    move-result-object p0

    .line 97
    invoke-interface {p0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    move-result-object p0

    .line 101
    check-cast p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 102
    .line 103
    if-eqz p0, :cond_3

    .line 104
    .line 105
    invoke-static {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$downloadManagerCancelled(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)V

    .line 106
    .line 107
    .line 108
    :cond_3
    return-void
.end method

.method public final completedDownload$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$CompletedDownload;
    .locals 1

    .line 1
    if-eqz p4, :cond_6

    .line 2
    .line 3
    invoke-interface {p4}, Ljava/lang/CharSequence;->length()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-eqz p0, :cond_6

    .line 8
    .line 9
    new-instance p0, Ljava/io/File;

    .line 10
    .line 11
    invoke-direct {p0, p4}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Ljava/io/File;->getName()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    if-eqz p1, :cond_0

    .line 19
    .line 20
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    if-nez v0, :cond_1

    .line 25
    .line 26
    :cond_0
    move-object p1, p0

    .line 27
    :cond_1
    new-instance p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$CompletedDownload;

    .line 28
    .line 29
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    if-eqz p2, :cond_2

    .line 33
    .line 34
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    if-nez v0, :cond_3

    .line 39
    .line 40
    :cond_2
    move-object p2, p1

    .line 41
    :cond_3
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    if-eqz p3, :cond_4

    .line 45
    .line 46
    invoke-interface {p3}, Ljava/lang/CharSequence;->length()I

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    if-nez v0, :cond_5

    .line 51
    .line 52
    :cond_4
    const-string p3, "text/plain"

    .line 53
    .line 54
    :cond_5
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$CompletedDownload;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    return-object p0

    .line 58
    :cond_6
    const/4 p0, 0x0

    .line 59
    return-object p0
.end method

.method public final downloadDestination$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/net/URI;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    invoke-direct {p0, v0, v0, p1, v0}, Ljava/net/URI;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0}, Ljava/net/URI;->toASCIIString()Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    const-string p1, "file://"

    .line 15
    .line 16
    invoke-static {p1, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method

.method public final downloadManagerEnded$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/Integer;)Z
    .locals 1

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    const/16 p0, 0x8

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eq v0, p0, :cond_0

    .line 10
    .line 11
    const/16 p0, 0x10

    .line 12
    .line 13
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    if-eq p1, p0, :cond_0

    .line 18
    .line 19
    const/4 p0, 0x0

    .line 20
    return p0

    .line 21
    :cond_0
    const/4 p0, 0x1

    .line 22
    return p0
.end method

.method public final downloadManagerOutcome$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/Integer;ILjava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    if-nez p1, :cond_0

    .line 3
    .line 4
    new-instance p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;

    .line 5
    .line 6
    const-string p1, "ECANCELED"

    .line 7
    .line 8
    const-string p2, "The download was removed before it finished"

    .line 9
    .line 10
    invoke-direct {p0, v0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    const/16 v1, 0x8

    .line 15
    .line 16
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    const-string v3, "EUNSPECIFIED"

    .line 21
    .line 22
    if-eq v2, v1, :cond_2

    .line 23
    .line 24
    const/16 p3, 0x10

    .line 25
    .line 26
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    if-ne v1, p3, :cond_1

    .line 31
    .line 32
    new-instance p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;

    .line 33
    .line 34
    invoke-virtual {p0, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->downloadManagerReason$com_dsh_mobile_react_native_blob_util_release(I)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    const-string p2, "The DownloadManager could not download the file: "

    .line 39
    .line 40
    invoke-static {p2, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    invoke-direct {p1, v0, v3, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    return-object p1

    .line 48
    :cond_1
    new-instance p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;

    .line 49
    .line 50
    new-instance p2, Ljava/lang/StringBuilder;

    .line 51
    .line 52
    const-string p3, "The DownloadManager ended the download with status "

    .line 53
    .line 54
    invoke-direct {p2, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object p1

    .line 64
    invoke-direct {p0, v0, v3, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    return-object p0

    .line 68
    :cond_2
    invoke-virtual {p0, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->downloadedFile$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    if-nez p0, :cond_3

    .line 73
    .line 74
    new-instance p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;

    .line 75
    .line 76
    const-string p1, "The DownloadManager did not report where it stored the file"

    .line 77
    .line 78
    invoke-direct {p0, v0, v3, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 79
    .line 80
    .line 81
    return-object p0

    .line 82
    :cond_3
    new-instance p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;

    .line 83
    .line 84
    invoke-direct {p1, p0, v0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    return-object p1
.end method

.method public final downloadManagerReason$com_dsh_mobile_react_native_blob_util_release(I)Ljava/lang/String;
    .locals 0

    .line 1
    const/16 p0, 0x64

    .line 2
    .line 3
    if-gt p0, p1, :cond_0

    .line 4
    .line 5
    const/16 p0, 0x258

    .line 6
    .line 7
    if-ge p1, p0, :cond_0

    .line 8
    .line 9
    const-string p0, "HTTP "

    .line 10
    .line 11
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0

    .line 16
    :cond_0
    const/16 p0, 0x3f0

    .line 17
    .line 18
    if-ne p1, p0, :cond_1

    .line 19
    .line 20
    const-string p0, "the download could not be resumed"

    .line 21
    .line 22
    return-object p0

    .line 23
    :cond_1
    const/16 p0, 0x3ef

    .line 24
    .line 25
    if-ne p1, p0, :cond_2

    .line 26
    .line 27
    const-string p0, "no external storage was found"

    .line 28
    .line 29
    return-object p0

    .line 30
    :cond_2
    const/16 p0, 0x3f1

    .line 31
    .line 32
    if-ne p1, p0, :cond_3

    .line 33
    .line 34
    const-string p0, "the file already exists"

    .line 35
    .line 36
    return-object p0

    .line 37
    :cond_3
    const/16 p0, 0x3e9

    .line 38
    .line 39
    if-ne p1, p0, :cond_4

    .line 40
    .line 41
    const-string p0, "the file could not be written"

    .line 42
    .line 43
    return-object p0

    .line 44
    :cond_4
    const/16 p0, 0x3ec

    .line 45
    .line 46
    if-ne p1, p0, :cond_5

    .line 47
    .line 48
    const-string p0, "the connection failed while receiving data"

    .line 49
    .line 50
    return-object p0

    .line 51
    :cond_5
    const/16 p0, 0x3ee

    .line 52
    .line 53
    if-ne p1, p0, :cond_6

    .line 54
    .line 55
    const-string p0, "there is not enough space"

    .line 56
    .line 57
    return-object p0

    .line 58
    :cond_6
    const/16 p0, 0x3ed

    .line 59
    .line 60
    if-ne p1, p0, :cond_7

    .line 61
    .line 62
    const-string p0, "too many redirects"

    .line 63
    .line 64
    return-object p0

    .line 65
    :cond_7
    const/16 p0, 0x3ea

    .line 66
    .line 67
    if-ne p1, p0, :cond_8

    .line 68
    .line 69
    const-string p0, "the server answered with an HTTP code it does not handle"

    .line 70
    .line 71
    return-object p0

    .line 72
    :cond_8
    const-string p0, "reason "

    .line 73
    .line 74
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    return-object p0
.end method

.method public final downloadedFile$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    if-eqz p1, :cond_1

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-eqz p0, :cond_1

    .line 8
    .line 9
    const-string p0, "file:"

    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    invoke-static {p1, p0, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    if-nez p0, :cond_0

    .line 17
    .line 18
    return-object p1

    .line 19
    :cond_0
    :try_start_0
    new-instance p0, Ljava/net/URI;

    .line 20
    .line 21
    invoke-direct {p0, p1}, Ljava/net/URI;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {p0}, Ljava/net/URI;->getPath()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p0
    :try_end_0
    .catch Ljava/net/URISyntaxException; {:try_start_0 .. :try_end_0} :catch_0

    .line 28
    return-object p0

    .line 29
    :catch_0
    const-string p0, "file://"

    .line 30
    .line 31
    invoke-static {p1, p0}, Lrq2;->E(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    return-object p0

    .line 36
    :cond_1
    const/4 p0, 0x0

    .line 37
    return-object p0
.end method

.method public final enableTls12OnPreLollipop(Lny1;)Lny1;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-object p1
.end method

.method public final getPool$com_dsh_mobile_react_native_blob_util_release()Lh50;
    .locals 0

    .line 1
    invoke-static {}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$getPool$cp()Lh50;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final getProgressReport$com_dsh_mobile_react_native_blob_util_release()Ljava/util/HashMap;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-static {}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$getProgressReport$cp()Ljava/util/HashMap;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final getReportProgress(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->getProgressReport$com_dsh_mobile_react_native_blob_util_release()Ljava/util/HashMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x0

    .line 12
    return-object p0

    .line 13
    :cond_0
    invoke-virtual {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->getProgressReport$com_dsh_mobile_react_native_blob_util_release()Ljava/util/HashMap;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    check-cast p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;

    .line 22
    .line 23
    return-object p0
.end method

.method public final getReportUploadProgress(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->getUploadProgressReport$com_dsh_mobile_react_native_blob_util_release()Ljava/util/HashMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x0

    .line 12
    return-object p0

    .line 13
    :cond_0
    invoke-virtual {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->getUploadProgressReport$com_dsh_mobile_react_native_blob_util_release()Ljava/util/HashMap;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    check-cast p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;

    .line 22
    .line 23
    return-object p0
.end method

.method public final getUploadProgressReport$com_dsh_mobile_react_native_blob_util_release()Ljava/util/HashMap;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-static {}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$getUploadProgressReport$cp()Ljava/util/HashMap;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final headerFields$com_dsh_mobile_react_native_blob_util_release(Lh31;)Ljava/util/Map;
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lh31;",
            ")",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lh31;->d()Ljava/util/Set;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 9
    .line 10
    const/16 v1, 0xa

    .line 11
    .line 12
    invoke-static {p0, v1}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    invoke-static {v1}, Lfp1;->d(I)I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    const/16 v2, 0x10

    .line 21
    .line 22
    if-ge v1, v2, :cond_0

    .line 23
    .line 24
    move v1, v2

    .line 25
    :cond_0
    invoke-direct {v0, v1}, Ljava/util/LinkedHashMap;-><init>(I)V

    .line 26
    .line 27
    .line 28
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    if-eqz v1, :cond_1

    .line 37
    .line 38
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    move-object v2, v1

    .line 43
    check-cast v2, Ljava/lang/String;

    .line 44
    .line 45
    invoke-virtual {p1, v2}, Lh31;->g(Ljava/lang/String;)Ljava/util/List;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    const/4 v7, 0x0

    .line 50
    const/16 v8, 0x3e

    .line 51
    .line 52
    const-string v4, ", "

    .line 53
    .line 54
    const/4 v5, 0x0

    .line 55
    const/4 v6, 0x0

    .line 56
    invoke-static/range {v3 .. v8}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v2

    .line 60
    invoke-interface {v0, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_1
    return-object v0
.end method

.method public final isBinaryContentType$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)Z
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p1, p0}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    const/4 p1, 0x0

    .line 17
    if-eqz p2, :cond_1

    .line 18
    .line 19
    invoke-interface {p2}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    move v1, p1

    .line 24
    :goto_0
    if-ge v1, v0, :cond_1

    .line 25
    .line 26
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    if-eqz v2, :cond_0

    .line 31
    .line 32
    sget-object v3, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 33
    .line 34
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    invoke-virtual {v2, v3}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v2

    .line 41
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    invoke-static {p0, v2, p1}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 45
    .line 46
    .line 47
    move-result v2

    .line 48
    if-nez v2, :cond_2

    .line 49
    .line 50
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 51
    .line 52
    goto :goto_0

    .line 53
    :cond_1
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 54
    .line 55
    .line 56
    move-result p2

    .line 57
    if-lez p2, :cond_3

    .line 58
    .line 59
    const-string p2, "text/"

    .line 60
    .line 61
    invoke-static {p0, p2, p1}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 62
    .line 63
    .line 64
    move-result p2

    .line 65
    if-nez p2, :cond_3

    .line 66
    .line 67
    const-string p2, "application/json"

    .line 68
    .line 69
    invoke-static {p0, p2, p1}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 70
    .line 71
    .line 72
    move-result p0

    .line 73
    if-nez p0, :cond_3

    .line 74
    .line 75
    :cond_2
    const/4 p0, 0x1

    .line 76
    return p0

    .line 77
    :cond_3
    return p1
.end method

.method public final keptForKey$com_dsh_mobile_react_native_blob_util_release(Ljava/io/File;Ljava/lang/String;IZ)Ljava/io/File;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-eqz p2, :cond_0

    .line 5
    .line 6
    if-eqz p4, :cond_0

    .line 7
    .line 8
    const/16 p0, 0xc8

    .line 9
    .line 10
    if-gt p0, p3, :cond_0

    .line 11
    .line 12
    const/16 p0, 0x12c

    .line 13
    .line 14
    if-ge p3, p0, :cond_0

    .line 15
    .line 16
    new-instance p0, Ljava/io/File;

    .line 17
    .line 18
    invoke-direct {p0, p2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p0}, Ljava/io/File;->delete()Z

    .line 22
    .line 23
    .line 24
    invoke-virtual {p1, p0}, Ljava/io/File;->renameTo(Ljava/io/File;)Z

    .line 25
    .line 26
    .line 27
    move-result p2

    .line 28
    if-eqz p2, :cond_0

    .line 29
    .line 30
    return-object p0

    .line 31
    :cond_0
    return-object p1
.end method

.method public final mayResend$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string p0, "GET"

    .line 5
    .line 6
    invoke-virtual {p1, p0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    if-nez p0, :cond_0

    .line 11
    .line 12
    const-string p0, "HEAD"

    .line 13
    .line 14
    invoke-virtual {p1, p0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    if-nez p0, :cond_0

    .line 19
    .line 20
    const/4 p0, 0x0

    .line 21
    return p0

    .line 22
    :cond_0
    const/4 p0, 0x1

    .line 23
    return p0
.end method

.method public final newConnectionPool$com_dsh_mobile_react_native_blob_util_release()Lh50;
    .locals 3

    .line 1
    new-instance p0, Lh50;

    .line 2
    .line 3
    const-wide/16 v0, 0x4

    .line 4
    .line 5
    sget-object v2, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 6
    .line 7
    invoke-direct {p0, v0, v1, v2}, Lh50;-><init>(JLjava/util/concurrent/TimeUnit;)V

    .line 8
    .line 9
    .line 10
    return-object p0
.end method

.method public final prepareDownloadTarget$com_dsh_mobile_react_native_blob_util_release(Ljava/io/File;Z)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0}, Ljava/io/File;->isDirectory()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Ljava/io/File;->mkdirs()Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-nez v0, :cond_0

    .line 21
    .line 22
    invoke-virtual {p0}, Ljava/io/File;->isDirectory()Z

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    if-nez p0, :cond_0

    .line 27
    .line 28
    invoke-virtual {p1}, Ljava/io/File;->getPath()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    const-string p1, "Failed to create parent directory of \'"

    .line 33
    .line 34
    const-string p2, "\'"

    .line 35
    .line 36
    invoke-static {p1, p0, p2}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    return-object p0

    .line 41
    :cond_0
    if-eqz p2, :cond_1

    .line 42
    .line 43
    invoke-virtual {p1}, Ljava/io/File;->isFile()Z

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    if-eqz p0, :cond_1

    .line 48
    .line 49
    invoke-virtual {p1}, Ljava/io/File;->delete()Z

    .line 50
    .line 51
    .line 52
    :cond_1
    const/4 p0, 0x0

    .line 53
    return-object p0
.end method

.method public final proceedOnce$com_dsh_mobile_react_native_blob_util_release(Lsf1;Lgd2;Lkotlin/jvm/functions/Function1;)Lqe2;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsf1;",
            "Lgd2;",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Lqe2;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    const/4 p0, 0x0

    .line 11
    :try_start_0
    check-cast p1, Lob2;

    .line 12
    .line 13
    invoke-virtual {p1, p2}, Lob2;->b(Lgd2;)Lqe2;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-interface {p3, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    check-cast p1, Lqe2;
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 22
    .line 23
    return-object p1

    .line 24
    :catch_0
    move-exception p1

    .line 25
    if-eqz p0, :cond_0

    .line 26
    .line 27
    invoke-virtual {p0}, Lqe2;->close()V

    .line 28
    .line 29
    .line 30
    :cond_0
    new-instance p0, Ljava/io/IOException;

    .line 31
    .line 32
    invoke-direct {p0, p1}, Ljava/io/IOException;-><init>(Ljava/lang/Throwable;)V

    .line 33
    .line 34
    .line 35
    throw p0

    .line 36
    :catch_1
    move-exception p1

    .line 37
    if-eqz p0, :cond_1

    .line 38
    .line 39
    invoke-virtual {p0}, Lqe2;->close()V

    .line 40
    .line 41
    .line 42
    :cond_1
    throw p1
.end method

.method public final storeLocalPath$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    new-array p0, p0, [C

    .line 9
    .line 10
    const/16 v0, 0x2f

    .line 11
    .line 12
    const/4 v1, 0x0

    .line 13
    aput-char v0, p0, v1

    .line 14
    .line 15
    invoke-static {p1, p0}, Lrq2;->T(Ljava/lang/String;[C)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    const-string p1, "/"

    .line 20
    .line 21
    invoke-static {p0, p1, p2}, Lo50;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0
.end method

.method public final withoutRetryAfter$com_dsh_mobile_react_native_blob_util_release(Lqe2;)Lqe2;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p1, Lqe2;->a0:I

    .line 5
    .line 6
    const/16 v1, 0x1f7

    .line 7
    .line 8
    if-ne v0, v1, :cond_0

    .line 9
    .line 10
    iget-object v0, p1, Lqe2;->X:Lgd2;

    .line 11
    .line 12
    iget-object v0, v0, Lgd2;->c:Ljava/lang/String;

    .line 13
    .line 14
    invoke-virtual {p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->mayResend$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Z

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    if-nez p0, :cond_0

    .line 19
    .line 20
    invoke-virtual {p1}, Lqe2;->h()Lpe2;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    const-string p1, "Retry-After"

    .line 25
    .line 26
    iget-object v0, p0, Lpe2;->f:Lg31;

    .line 27
    .line 28
    invoke-virtual {v0, p1}, Lg31;->g(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p0}, Lpe2;->a()Lqe2;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    return-object p0

    .line 36
    :cond_0
    return-object p1
.end method
