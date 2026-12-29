.class public final Lcom/dsh/mobile/VoiceOnDeviceEngine;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/VoiceOnDeviceEngine$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/VoiceOnDeviceEngine$Companion;

.field private static final DEFAULT_THREADS:I = 0x2

.field private static final PARTIAL_INTERVAL_MS:J = 0x320L

.field private static final PARTIAL_MIN_SAMPLES:I = 0x2ee0

.field private static final PARTIAL_WINDOW_SECONDS:I = 0xc


# instance fields
.field private asr:Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

.field private asrDir:Ljava/lang/String;

.field private volatile lastLang:Ljava/lang/String;

.field private online:Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

.field private onlineDir:Ljava/lang/String;

.field private punctuation:Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;

.field private punctuationDir:Ljava/lang/String;

.field private speaker:Lcom/dsh/mobile/SpeakerState;

.field private speakerDir:Ljava/lang/String;

.field private vad:Lcom/k2fsa/sherpa/onnx/Vad;

.field private vadDir:Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/VoiceOnDeviceEngine$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/VoiceOnDeviceEngine$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->Companion:Lcom/dsh/mobile/VoiceOnDeviceEngine$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const-string v0, "unknown"

    .line 5
    .line 6
    iput-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->lastLang:Ljava/lang/String;

    .line 7
    .line 8
    return-void
.end method

.method public static synthetic a(Ljava/io/File;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->firstFile$lambda$0(Ljava/io/File;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final applyPunctuation(Ljava/lang/String;Z)Ljava/lang/String;
    .locals 1

    .line 1
    if-eqz p2, :cond_1

    .line 2
    .line 3
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuation:Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;

    .line 4
    .line 5
    if-eqz p0, :cond_1

    .line 6
    .line 7
    sget-object p2, Lcom/dsh/mobile/VoicePcm;->INSTANCE:Lcom/dsh/mobile/VoicePcm;

    .line 8
    .line 9
    invoke-virtual {p2, p1}, Lcom/dsh/mobile/VoicePcm;->hasPunctuation(Ljava/lang/String;)Z

    .line 10
    .line 11
    .line 12
    move-result p2

    .line 13
    if-nez p2, :cond_1

    .line 14
    .line 15
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 16
    .line 17
    .line 18
    move-result p2

    .line 19
    const/4 v0, 0x4

    .line 20
    if-lt p2, v0, :cond_1

    .line 21
    .line 22
    :try_start_0
    invoke-virtual {p0, p1}, Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    goto :goto_0

    .line 27
    :catchall_0
    move-exception p0

    .line 28
    new-instance p2, Lye2;

    .line 29
    .line 30
    invoke-direct {p2, p0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 31
    .line 32
    .line 33
    move-object p0, p2

    .line 34
    :goto_0
    invoke-static {p0}, Lze2;->a(Ljava/lang/Object;)Ljava/lang/Throwable;

    .line 35
    .line 36
    .line 37
    move-result-object p2

    .line 38
    if-nez p2, :cond_0

    .line 39
    .line 40
    move-object p1, p0

    .line 41
    :cond_0
    check-cast p1, Ljava/lang/String;

    .line 42
    .line 43
    :cond_1
    return-object p1
.end method

.method private final decode(Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;[FLjava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    :try_start_0
    invoke-virtual {p1}, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->a()Lcom/k2fsa/sherpa/onnx/OfflineStream;

    .line 2
    .line 3
    .line 4
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 5
    :try_start_1
    invoke-virtual {v0, p2}, Lcom/k2fsa/sherpa/onnx/OfflineStream;->a([F)V

    .line 6
    .line 7
    .line 8
    invoke-static {p3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 9
    .line 10
    .line 11
    move-result p2

    .line 12
    if-nez p2, :cond_0

    .line 13
    .line 14
    const-string p2, "auto"

    .line 15
    .line 16
    invoke-virtual {p3, p2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result p2

    .line 20
    if-nez p2, :cond_0

    .line 21
    .line 22
    invoke-virtual {v0, p3}, Lcom/k2fsa/sherpa/onnx/OfflineStream;->b(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    :cond_0
    invoke-virtual {p1, v0}, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->b(Lcom/k2fsa/sherpa/onnx/OfflineStream;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p1, v0}, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->c(Lcom/k2fsa/sherpa/onnx/OfflineStream;)Lcom/k2fsa/sherpa/onnx/OfflineRecognizerResult;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    const/4 p1, 0x0

    .line 36
    invoke-direct {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->normalizeLang(Ljava/lang/String;)Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p2

    .line 40
    iput-object p2, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->lastLang:Ljava/lang/String;

    .line 41
    .line 42
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 43
    .line 44
    .line 45
    throw p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 46
    :catchall_0
    move-exception p0

    .line 47
    :try_start_2
    invoke-virtual {v0}, Lcom/k2fsa/sherpa/onnx/OfflineStream;->finalize()V

    .line 48
    .line 49
    .line 50
    throw p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 51
    :catchall_1
    move-exception p0

    .line 52
    new-instance p1, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 53
    .line 54
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p2

    .line 58
    if-eqz p2, :cond_1

    .line 59
    .line 60
    move-object p0, p2

    .line 61
    :cond_1
    new-instance p2, Ljava/lang/StringBuilder;

    .line 62
    .line 63
    const-string p3, "\u8bc6\u522b\u5931\u8d25\uff1a"

    .line 64
    .line 65
    invoke-direct {p2, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    const-string p2, "voice_ondevice_failed"

    .line 76
    .line 77
    invoke-direct {p1, p2, p0}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    throw p1
.end method

.method public static synthetic decode$default(Lcom/dsh/mobile/VoiceOnDeviceEngine;Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;[FLjava/lang/String;ILjava/lang/Object;)Ljava/lang/String;
    .locals 0

    .line 1
    and-int/lit8 p4, p4, 0x4

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const-string p3, "auto"

    .line 6
    .line 7
    :cond_0
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->decode(Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;[FLjava/lang/String;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method private final drainSegments(Lcom/dsh/mobile/VoiceStreamSession;)Ljava/util/List;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/dsh/mobile/VoiceStreamSession;",
            ")",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance p0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getVad$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/Vad;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0}, Lcom/k2fsa/sherpa/onnx/Vad;->b()Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_0
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getVad$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/Vad;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    invoke-virtual {p0}, Lcom/k2fsa/sherpa/onnx/Vad;->d()Lcom/k2fsa/sherpa/onnx/SpeechSegment;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    const/4 p0, 0x0

    .line 35
    throw p0
.end method

.method private final embeddingOf(Lcom/dsh/mobile/SpeakerState;Ljava/io/File;)[F
    .locals 4

    .line 1
    const-string p0, "\u58f0\u7eb9\u7ef4\u5ea6\u4e0d\u5bf9\uff1a"

    .line 2
    .line 3
    sget-object v0, Lcom/dsh/mobile/VoicePcm;->INSTANCE:Lcom/dsh/mobile/VoicePcm;

    .line 4
    .line 5
    invoke-virtual {v0, p2}, Lcom/dsh/mobile/VoicePcm;->readAudio(Ljava/io/File;)Lcom/dsh/mobile/VoiceAudio;

    .line 6
    .line 7
    .line 8
    move-result-object p2

    .line 9
    invoke-virtual {p1}, Lcom/dsh/mobile/SpeakerState;->getExtractor()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;->b()Lcom/k2fsa/sherpa/onnx/OnlineStream;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    :try_start_0
    invoke-virtual {p2}, Lcom/dsh/mobile/VoiceAudio;->getSamples()[F

    .line 18
    .line 19
    .line 20
    move-result-object p2

    .line 21
    invoke-virtual {v0, p2}, Lcom/k2fsa/sherpa/onnx/OnlineStream;->a([F)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {p1}, Lcom/dsh/mobile/SpeakerState;->getExtractor()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;

    .line 25
    .line 26
    .line 27
    move-result-object p2

    .line 28
    invoke-virtual {p2, v0}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;->d(Lcom/k2fsa/sherpa/onnx/OnlineStream;)Z

    .line 29
    .line 30
    .line 31
    move-result p2

    .line 32
    if-eqz p2, :cond_1

    .line 33
    .line 34
    invoke-virtual {p1}, Lcom/dsh/mobile/SpeakerState;->getExtractor()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;

    .line 35
    .line 36
    .line 37
    move-result-object p2

    .line 38
    invoke-virtual {p2, v0}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;->a(Lcom/k2fsa/sherpa/onnx/OnlineStream;)[F

    .line 39
    .line 40
    .line 41
    move-result-object p2

    .line 42
    array-length v1, p2

    .line 43
    invoke-virtual {p1}, Lcom/dsh/mobile/SpeakerState;->getDim()I

    .line 44
    .line 45
    .line 46
    move-result v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 47
    if-ne v1, v2, :cond_0

    .line 48
    .line 49
    invoke-virtual {v0}, Lcom/k2fsa/sherpa/onnx/OnlineStream;->finalize()V

    .line 50
    .line 51
    .line 52
    return-object p2

    .line 53
    :cond_0
    :try_start_1
    new-instance v1, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 54
    .line 55
    const-string v2, "voice_ondevice_speaker_failed"

    .line 56
    .line 57
    array-length p2, p2

    .line 58
    invoke-virtual {p1}, Lcom/dsh/mobile/SpeakerState;->getDim()I

    .line 59
    .line 60
    .line 61
    move-result p1

    .line 62
    new-instance v3, Ljava/lang/StringBuilder;

    .line 63
    .line 64
    invoke-direct {v3, p0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    invoke-virtual {v3, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    const-string p0, " != "

    .line 71
    .line 72
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    invoke-direct {v1, v2, p0}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 83
    .line 84
    .line 85
    throw v1

    .line 86
    :cond_1
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 87
    .line 88
    const-string p1, "voice_ondevice_speaker_unavailable"

    .line 89
    .line 90
    const-string p2, "\u8fd9\u6bb5\u5f55\u97f3\u592a\u77ed\uff0c\u7b97\u4e0d\u51fa\u58f0\u7eb9"

    .line 91
    .line 92
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 96
    :catchall_0
    move-exception p0

    .line 97
    invoke-virtual {v0}, Lcom/k2fsa/sherpa/onnx/OnlineStream;->finalize()V

    .line 98
    .line 99
    .line 100
    throw p0
.end method

.method private final varargs firstFile(Ljava/io/File;[Ljava/lang/String;)Ljava/io/File;
    .locals 10

    .line 1
    array-length p0, p2

    .line 2
    const/4 v0, 0x0

    .line 3
    move v1, v0

    .line 4
    :goto_0
    const/4 v2, 0x0

    .line 5
    if-ge v1, p0, :cond_4

    .line 6
    .line 7
    aget-object v3, p2, v1

    .line 8
    .line 9
    const-string v4, "*.onnx"

    .line 10
    .line 11
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    move-result v4

    .line 15
    if-eqz v4, :cond_2

    .line 16
    .line 17
    new-instance v3, Lr83;

    .line 18
    .line 19
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p1, v3}, Ljava/io/File;->listFiles(Ljava/io/FileFilter;)[Ljava/io/File;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    if-eqz v3, :cond_1

    .line 27
    .line 28
    array-length v4, v3

    .line 29
    if-eqz v4, :cond_1

    .line 30
    .line 31
    aget-object v2, v3, v0

    .line 32
    .line 33
    array-length v4, v3

    .line 34
    const/4 v5, 0x1

    .line 35
    sub-int/2addr v4, v5

    .line 36
    if-eqz v4, :cond_1

    .line 37
    .line 38
    invoke-virtual {v2}, Ljava/io/File;->getName()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v6

    .line 42
    if-gt v5, v4, :cond_1

    .line 43
    .line 44
    :goto_1
    aget-object v7, v3, v5

    .line 45
    .line 46
    invoke-virtual {v7}, Ljava/io/File;->getName()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v8

    .line 50
    invoke-virtual {v6, v8}, Ljava/lang/String;->compareTo(Ljava/lang/Object;)I

    .line 51
    .line 52
    .line 53
    move-result v9

    .line 54
    if-lez v9, :cond_0

    .line 55
    .line 56
    move-object v2, v7

    .line 57
    move-object v6, v8

    .line 58
    :cond_0
    if-eq v5, v4, :cond_1

    .line 59
    .line 60
    add-int/lit8 v5, v5, 0x1

    .line 61
    .line 62
    goto :goto_1

    .line 63
    :cond_1
    if-eqz v2, :cond_3

    .line 64
    .line 65
    return-object v2

    .line 66
    :cond_2
    new-instance v2, Ljava/io/File;

    .line 67
    .line 68
    invoke-direct {v2, p1, v3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v2}, Ljava/io/File;->isFile()Z

    .line 72
    .line 73
    .line 74
    move-result v3

    .line 75
    if-eqz v3, :cond_3

    .line 76
    .line 77
    return-object v2

    .line 78
    :cond_3
    add-int/lit8 v1, v1, 0x1

    .line 79
    .line 80
    goto :goto_0

    .line 81
    :cond_4
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 82
    .line 83
    invoke-virtual {p1}, Ljava/io/File;->getPath()Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object p1

    .line 87
    const-string v0, " / "

    .line 88
    .line 89
    const/16 v1, 0x3e

    .line 90
    .line 91
    invoke-static {p2, v0, v2, v1}, Lbb;->x([Ljava/lang/Object;Ljava/lang/String;Lp2;I)Ljava/lang/String;

    .line 92
    .line 93
    .line 94
    move-result-object p2

    .line 95
    const-string v0, "\u6a21\u578b\u76ee\u5f55 "

    .line 96
    .line 97
    const-string v1, " \u91cc\u7f3a\u5c11 "

    .line 98
    .line 99
    invoke-static {v0, p1, v1, p2}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object p1

    .line 103
    const-string p2, "voice_ondevice_model_missing"

    .line 104
    .line 105
    invoke-direct {p0, p2, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    throw p0
.end method

.method private static final firstFile$lambda$0(Ljava/io/File;)Z
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/io/File;->isFile()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/io/File;->getName()Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    const-string v0, ".onnx"

    .line 16
    .line 17
    invoke-static {p0, v0, v1}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    if-eqz p0, :cond_0

    .line 22
    .line 23
    const/4 p0, 0x1

    .line 24
    return p0

    .line 25
    :cond_0
    return v1
.end method

.method private static final loadModel$pathOf(Ljava/io/File;Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    new-instance v0, Ljava/io/File;

    .line 2
    .line 3
    invoke-direct {v0, p0, p1}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/io/File;->isFile()Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    if-eqz p0, :cond_0

    .line 11
    .line 12
    invoke-virtual {v0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_0
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 21
    .line 22
    const-string v0, "\u7f3a\u5c11\u6587\u4ef6\uff1a"

    .line 23
    .line 24
    invoke-static {v0, p1}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    const-string v0, "voice_ondevice_model_missing"

    .line 29
    .line 30
    invoke-direct {p0, v0, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    throw p0
.end method

.method private final maybePartial(Lcom/dsh/mobile/VoiceStreamSession;)Ljava/lang/String;
    .locals 6

    .line 1
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getLastPartialAt$com_dsh_mobile_app_directRelease()J

    .line 6
    .line 7
    .line 8
    move-result-wide v2

    .line 9
    sub-long v2, v0, v2

    .line 10
    .line 11
    const-wide/16 v4, 0x320

    .line 12
    .line 13
    cmp-long v2, v2, v4

    .line 14
    .line 15
    const/4 v3, 0x0

    .line 16
    if-gez v2, :cond_0

    .line 17
    .line 18
    return-object v3

    .line 19
    :cond_0
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getRolling$com_dsh_mobile_app_directRelease()Ljava/util/ArrayList;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    const/16 v4, 0x2ee0

    .line 28
    .line 29
    if-ge v2, v4, :cond_1

    .line 30
    .line 31
    return-object v3

    .line 32
    :cond_1
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getVad$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/Vad;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v2}, Lcom/k2fsa/sherpa/onnx/Vad;->e()Z

    .line 40
    .line 41
    .line 42
    move-result v2

    .line 43
    if-nez v2, :cond_2

    .line 44
    .line 45
    return-object v3

    .line 46
    :cond_2
    invoke-virtual {p1, v0, v1}, Lcom/dsh/mobile/VoiceStreamSession;->setLastPartialAt$com_dsh_mobile_app_directRelease(J)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getRecognizer$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    invoke-direct {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->recentSamples(Lcom/dsh/mobile/VoiceStreamSession;)[F

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getLang()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v2

    .line 64
    invoke-direct {p0, v0, v1, v2}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->decode(Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;[FLjava/lang/String;)Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    if-eqz v1, :cond_3

    .line 73
    .line 74
    return-object v3

    .line 75
    :cond_3
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getFinalText$com_dsh_mobile_app_directRelease()Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    move-result-object v1

    .line 79
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object v1

    .line 83
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getPunctuate()Z

    .line 84
    .line 85
    .line 86
    move-result v2

    .line 87
    invoke-direct {p0, v0, v2}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->applyPunctuation(Ljava/lang/String;Z)Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    invoke-static {v1, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getLastPartialText$com_dsh_mobile_app_directRelease()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v0

    .line 99
    invoke-virtual {p0, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    move-result v0

    .line 103
    if-eqz v0, :cond_4

    .line 104
    .line 105
    return-object v3

    .line 106
    :cond_4
    invoke-virtual {p1, p0}, Lcom/dsh/mobile/VoiceStreamSession;->setLastPartialText$com_dsh_mobile_app_directRelease(Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    return-object p0
.end method

.method private final normalizeLang(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    const-string p0, "unknown"

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    if-eqz p1, :cond_0

    .line 14
    .line 15
    sget-object v0, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 16
    .line 17
    invoke-virtual {p1, v0}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    const-string v0, "<|"

    .line 25
    .line 26
    invoke-static {p1, v0}, Lrq2;->E(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    const-string v0, "|>"

    .line 31
    .line 32
    invoke-static {p1, v0}, Lrq2;->F(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    if-eqz v0, :cond_0

    .line 49
    .line 50
    const-string v0, "nospeech"

    .line 51
    .line 52
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    if-nez v0, :cond_0

    .line 57
    .line 58
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    move-result v0

    .line 62
    if-nez v0, :cond_0

    .line 63
    .line 64
    const-string v0, "auto"

    .line 65
    .line 66
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    if-nez v0, :cond_0

    .line 71
    .line 72
    return-object p1

    .line 73
    :cond_0
    return-object p0
.end method

.method private final recentSamples(Lcom/dsh/mobile/VoiceStreamSession;)[F
    .locals 5

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getRolling$com_dsh_mobile_app_directRelease()Ljava/util/ArrayList;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    const v0, 0x2ee00

    .line 10
    .line 11
    .line 12
    sub-int/2addr p0, v0

    .line 13
    const/4 v0, 0x0

    .line 14
    invoke-static {v0, p0}, Ljava/lang/Math;->max(II)I

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getRolling$com_dsh_mobile_app_directRelease()Ljava/util/ArrayList;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    sub-int/2addr v1, p0

    .line 27
    new-array v2, v1, [F

    .line 28
    .line 29
    :goto_0
    if-ge v0, v1, :cond_0

    .line 30
    .line 31
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getRolling$com_dsh_mobile_app_directRelease()Ljava/util/ArrayList;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    add-int v4, p0, v0

    .line 36
    .line 37
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    check-cast v3, Ljava/lang/Number;

    .line 45
    .line 46
    invoke-virtual {v3}, Ljava/lang/Number;->floatValue()F

    .line 47
    .line 48
    .line 49
    move-result v3

    .line 50
    aput v3, v2, v0

    .line 51
    .line 52
    add-int/lit8 v0, v0, 0x1

    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_0
    return-object v2
.end method

.method private final takeRolling(Lcom/dsh/mobile/VoiceStreamSession;)[F
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->takeRollingCopy(Lcom/dsh/mobile/VoiceStreamSession;)[F

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getRolling$com_dsh_mobile_app_directRelease()Ljava/util/ArrayList;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    invoke-virtual {p1}, Ljava/util/ArrayList;->clear()V

    .line 10
    .line 11
    .line 12
    return-object p0
.end method

.method private final takeRollingCopy(Lcom/dsh/mobile/VoiceStreamSession;)[F
    .locals 3

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getRolling$com_dsh_mobile_app_directRelease()Ljava/util/ArrayList;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    new-array p0, p0, [F

    .line 10
    .line 11
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getRolling$com_dsh_mobile_app_directRelease()Ljava/util/ArrayList;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-interface {v0}, Ljava/util/Collection;->size()I

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    const/4 v1, 0x0

    .line 20
    :goto_0
    if-ge v1, v0, :cond_0

    .line 21
    .line 22
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getRolling$com_dsh_mobile_app_directRelease()Ljava/util/ArrayList;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    check-cast v2, Ljava/lang/Number;

    .line 34
    .line 35
    invoke-virtual {v2}, Ljava/lang/Number;->floatValue()F

    .line 36
    .line 37
    .line 38
    move-result v2

    .line 39
    aput v2, p0, v1

    .line 40
    .line 41
    add-int/lit8 v1, v1, 0x1

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_0
    return-object p0
.end method


# virtual methods
.method public final cancelStream(Lcom/dsh/mobile/VoiceStreamSession;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getOnlineStream$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/OnlineStream;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    if-eqz p0, :cond_1

    .line 9
    .line 10
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getOnline$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    invoke-virtual {v0, p0}, Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;->e(Lcom/k2fsa/sherpa/onnx/OnlineStream;)V

    .line 17
    .line 18
    .line 19
    :cond_0
    invoke-virtual {p0}, Lcom/k2fsa/sherpa/onnx/OnlineStream;->finalize()V

    .line 20
    .line 21
    .line 22
    :cond_1
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getVad$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/Vad;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    if-eqz p0, :cond_2

    .line 27
    .line 28
    invoke-virtual {p0}, Lcom/k2fsa/sherpa/onnx/Vad;->g()V

    .line 29
    .line 30
    .line 31
    :cond_2
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getRolling$com_dsh_mobile_app_directRelease()Ljava/util/ArrayList;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-virtual {p0}, Ljava/util/ArrayList;->clear()V

    .line 36
    .line 37
    .line 38
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getFinalText$com_dsh_mobile_app_directRelease()Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    const/4 p1, 0x0

    .line 43
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->setLength(I)V

    .line 44
    .line 45
    .line 46
    return-void
.end method

.method public final currentLang()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->lastLang:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final detectLanguage()Ljava/util/Map;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->lastLang:Ljava/lang/String;

    .line 2
    .line 3
    new-instance v1, Li12;

    .line 4
    .line 5
    const-string v2, "lang"

    .line 6
    .line 7
    invoke-direct {v1, v2, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 8
    .line 9
    .line 10
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->lastLang:Ljava/lang/String;

    .line 11
    .line 12
    const-string v0, "unknown"

    .line 13
    .line 14
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    if-eqz p0, :cond_0

    .line 19
    .line 20
    const-wide/16 v2, 0x0

    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    const-wide/high16 v2, 0x3ff0000000000000L    # 1.0

    .line 24
    .line 25
    :goto_0
    invoke-static {v2, v3}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    new-instance v0, Li12;

    .line 30
    .line 31
    const-string v2, "confidence"

    .line 32
    .line 33
    invoke-direct {v0, v2, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    filled-new-array {v1, v0}, [Li12;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    invoke-static {p0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    return-object p0
.end method

.method public final enrollSpeaker(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ")",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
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
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speaker:Lcom/dsh/mobile/SpeakerState;

    .line 8
    .line 9
    const-string v1, "voice_ondevice_speaker_unavailable"

    .line 10
    .line 11
    if-eqz v0, :cond_2

    .line 12
    .line 13
    invoke-static {p1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    if-nez v2, :cond_1

    .line 18
    .line 19
    new-instance v1, Ljava/io/File;

    .line 20
    .line 21
    invoke-direct {v1, p2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->embeddingOf(Lcom/dsh/mobile/SpeakerState;Ljava/io/File;)[F

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-virtual {v0}, Lcom/dsh/mobile/SpeakerState;->getManager()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;

    .line 29
    .line 30
    .line 31
    move-result-object p2

    .line 32
    invoke-virtual {p2, p1, p0}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->a(Ljava/lang/String;[F)Z

    .line 33
    .line 34
    .line 35
    move-result p0

    .line 36
    if-eqz p0, :cond_0

    .line 37
    .line 38
    new-instance p0, Li12;

    .line 39
    .line 40
    const-string p2, "name"

    .line 41
    .line 42
    invoke-direct {p0, p2, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    invoke-virtual {v0}, Lcom/dsh/mobile/SpeakerState;->getDim()I

    .line 46
    .line 47
    .line 48
    move-result p1

    .line 49
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    new-instance p2, Li12;

    .line 54
    .line 55
    const-string v0, "dim"

    .line 56
    .line 57
    invoke-direct {p2, v0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 58
    .line 59
    .line 60
    filled-new-array {p0, p2}, [Li12;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    invoke-static {p0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    return-object p0

    .line 69
    :cond_0
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 70
    .line 71
    const-string p1, "voice_ondevice_speaker_failed"

    .line 72
    .line 73
    const-string p2, "\u58f0\u7eb9\u767b\u8bb0\u5931\u8d25"

    .line 74
    .line 75
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    throw p0

    .line 79
    :cond_1
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 80
    .line 81
    const-string p1, "\u58f0\u7eb9\u540d\u5b57\u662f\u7a7a\u7684"

    .line 82
    .line 83
    invoke-direct {p0, v1, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    throw p0

    .line 87
    :cond_2
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 88
    .line 89
    const-string p1, "\u8fd8\u6ca1\u6709\u88c5\u8f7d\u58f0\u7eb9\u6a21\u578b"

    .line 90
    .line 91
    invoke-direct {p0, v1, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 92
    .line 93
    .line 94
    throw p0
.end method

.method public final feed(Lcom/dsh/mobile/VoiceStreamSession;[F)Lcom/dsh/mobile/VoiceFeedResult;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    array-length v0, p2

    .line 8
    const/4 v1, 0x0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    new-instance p0, Lcom/dsh/mobile/VoiceFeedResult;

    .line 12
    .line 13
    sget-object p1, Lvk0;->W:Lvk0;

    .line 14
    .line 15
    invoke-direct {p0, p1, v1}, Lcom/dsh/mobile/VoiceFeedResult;-><init>(Ljava/util/List;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-object p0

    .line 19
    :cond_0
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getOnline$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getOnlineStream$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/OnlineStream;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    if-eqz v0, :cond_2

    .line 28
    .line 29
    if-eqz v2, :cond_2

    .line 30
    .line 31
    invoke-virtual {v2, p2}, Lcom/k2fsa/sherpa/onnx/OnlineStream;->a([F)V

    .line 32
    .line 33
    .line 34
    :goto_0
    invoke-virtual {v0, v2}, Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;->d(Lcom/k2fsa/sherpa/onnx/OnlineStream;)Z

    .line 35
    .line 36
    .line 37
    move-result p0

    .line 38
    if-eqz p0, :cond_1

    .line 39
    .line 40
    invoke-virtual {v0, v2}, Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;->b(Lcom/k2fsa/sherpa/onnx/OnlineStream;)V

    .line 41
    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_1
    invoke-virtual {v0, v2}, Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;->c(Lcom/k2fsa/sherpa/onnx/OnlineStream;)Lcom/k2fsa/sherpa/onnx/OnlineRecognizerResult;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 49
    .line 50
    .line 51
    invoke-static {v1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 52
    .line 53
    .line 54
    throw v1

    .line 55
    :cond_2
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getRolling$com_dsh_mobile_app_directRelease()Ljava/util/ArrayList;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    invoke-static {p2}, Lbb;->D([F)Ljava/util/List;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 64
    .line 65
    .line 66
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getVad$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/Vad;

    .line 67
    .line 68
    .line 69
    move-result-object v0

    .line 70
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 71
    .line 72
    .line 73
    invoke-virtual {v0, p2}, Lcom/k2fsa/sherpa/onnx/Vad;->a([F)V

    .line 74
    .line 75
    .line 76
    invoke-direct {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->drainSegments(Lcom/dsh/mobile/VoiceStreamSession;)Ljava/util/List;

    .line 77
    .line 78
    .line 79
    move-result-object p2

    .line 80
    invoke-direct {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->maybePartial(Lcom/dsh/mobile/VoiceStreamSession;)Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    new-instance p1, Lcom/dsh/mobile/VoiceFeedResult;

    .line 85
    .line 86
    invoke-direct {p1, p2, p0}, Lcom/dsh/mobile/VoiceFeedResult;-><init>(Ljava/util/List;Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    return-object p1
.end method

.method public final feedVadSession(Lcom/dsh/mobile/VadSession;[F)Lcom/dsh/mobile/VadFeedResult;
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
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vad:Lcom/k2fsa/sherpa/onnx/Vad;

    .line 8
    .line 9
    if-eqz p0, :cond_1

    .line 10
    .line 11
    invoke-virtual {p0, p2}, Lcom/k2fsa/sherpa/onnx/Vad;->a([F)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/k2fsa/sherpa/onnx/Vad;->e()Z

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    const/4 v0, 0x0

    .line 19
    :goto_0
    invoke-virtual {p0}, Lcom/k2fsa/sherpa/onnx/Vad;->b()Z

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-nez v1, :cond_0

    .line 24
    .line 25
    invoke-virtual {p0}, Lcom/k2fsa/sherpa/onnx/Vad;->f()V

    .line 26
    .line 27
    .line 28
    const/4 v0, 0x1

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    array-length p0, p2

    .line 31
    mul-int/lit16 p0, p0, 0x3e8

    .line 32
    .line 33
    div-int/lit16 p0, p0, 0x3e80

    .line 34
    .line 35
    new-instance p2, Lcom/dsh/mobile/VadFeedResult;

    .line 36
    .line 37
    invoke-direct {p2, p1, v0, p0}, Lcom/dsh/mobile/VadFeedResult;-><init>(ZZI)V

    .line 38
    .line 39
    .line 40
    return-object p2

    .line 41
    :cond_1
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 42
    .line 43
    const-string p1, "voice_ondevice_model_missing"

    .line 44
    .line 45
    const-string p2, "\u8fd8\u6ca1\u6709\u88c5\u8f7d VAD \u6a21\u578b"

    .line 46
    .line 47
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    throw p0
.end method

.method public final finishStream(Lcom/dsh/mobile/VoiceStreamSession;)Lcom/dsh/mobile/VoiceFinishResult;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getOnline$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getOnlineStream$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/OnlineStream;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    if-eqz v0, :cond_1

    .line 13
    .line 14
    if-eqz v1, :cond_1

    .line 15
    .line 16
    new-instance p0, Ljava/util/ArrayList;

    .line 17
    .line 18
    :goto_0
    invoke-virtual {v0, v1}, Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;->d(Lcom/k2fsa/sherpa/onnx/OnlineStream;)Z

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    if-eqz p0, :cond_0

    .line 23
    .line 24
    invoke-virtual {v0, v1}, Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;->b(Lcom/k2fsa/sherpa/onnx/OnlineStream;)V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    invoke-virtual {v0, v1}, Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;->c(Lcom/k2fsa/sherpa/onnx/OnlineStream;)Lcom/k2fsa/sherpa/onnx/OnlineRecognizerResult;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    const/4 p0, 0x0

    .line 36
    invoke-static {p0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 37
    .line 38
    .line 39
    throw p0

    .line 40
    :cond_1
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getVad$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/Vad;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v0}, Lcom/k2fsa/sherpa/onnx/Vad;->c()V

    .line 48
    .line 49
    .line 50
    invoke-direct {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->drainSegments(Lcom/dsh/mobile/VoiceStreamSession;)Ljava/util/List;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    invoke-static {v0}, Lp20;->X(Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    invoke-direct {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->takeRolling(Lcom/dsh/mobile/VoiceStreamSession;)[F

    .line 59
    .line 60
    .line 61
    move-result-object v1

    .line 62
    array-length v2, v1

    .line 63
    const/16 v3, 0x1770

    .line 64
    .line 65
    if-lt v2, v3, :cond_2

    .line 66
    .line 67
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getRecognizer$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 68
    .line 69
    .line 70
    move-result-object v2

    .line 71
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 72
    .line 73
    .line 74
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getLang()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v3

    .line 78
    invoke-direct {p0, v2, v1, v3}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->decode(Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;[FLjava/lang/String;)Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v1

    .line 82
    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 83
    .line 84
    .line 85
    move-result v2

    .line 86
    if-nez v2, :cond_2

    .line 87
    .line 88
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getPunctuate()Z

    .line 89
    .line 90
    .line 91
    move-result v2

    .line 92
    invoke-direct {p0, v1, v2}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->applyPunctuation(Ljava/lang/String;Z)Ljava/lang/String;

    .line 93
    .line 94
    .line 95
    move-result-object v1

    .line 96
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getFinalText$com_dsh_mobile_app_directRelease()Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    move-result-object v2

    .line 100
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 101
    .line 102
    .line 103
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    :cond_2
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getVad$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/Vad;

    .line 107
    .line 108
    .line 109
    move-result-object v1

    .line 110
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 111
    .line 112
    .line 113
    invoke-virtual {v1}, Lcom/k2fsa/sherpa/onnx/Vad;->g()V

    .line 114
    .line 115
    .line 116
    new-instance v1, Lcom/dsh/mobile/VoiceFinishResult;

    .line 117
    .line 118
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getFinalText$com_dsh_mobile_app_directRelease()Ljava/lang/StringBuilder;

    .line 119
    .line 120
    .line 121
    move-result-object p1

    .line 122
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object p1

    .line 126
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->lastLang:Ljava/lang/String;

    .line 127
    .line 128
    invoke-direct {v1, p1, v0, p0}, Lcom/dsh/mobile/VoiceFinishResult;-><init>(Ljava/lang/String;Ljava/util/List;Ljava/lang/String;)V

    .line 129
    .line 130
    .line 131
    return-object v1
.end method

.method public final identifySpeaker(Ljava/lang/String;F)Ljava/util/Map;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "F)",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speaker:Lcom/dsh/mobile/SpeakerState;

    .line 5
    .line 6
    if-eqz v0, :cond_2

    .line 7
    .line 8
    new-instance v1, Ljava/io/File;

    .line 9
    .line 10
    invoke-direct {v1, p1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->embeddingOf(Lcom/dsh/mobile/SpeakerState;Ljava/io/File;)[F

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    :try_start_0
    invoke-virtual {v0}, Lcom/dsh/mobile/SpeakerState;->getManager()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-virtual {p1, p2, p0}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->c(F[F)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 25
    goto :goto_0

    .line 26
    :catchall_0
    move-exception p0

    .line 27
    new-instance p1, Lye2;

    .line 28
    .line 29
    invoke-direct {p1, p0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 30
    .line 31
    .line 32
    move-object p0, p1

    .line 33
    :goto_0
    nop

    .line 34
    instance-of p1, p0, Lye2;

    .line 35
    .line 36
    if-eqz p1, :cond_0

    .line 37
    .line 38
    const/4 p0, 0x0

    .line 39
    :cond_0
    check-cast p0, Ljava/lang/String;

    .line 40
    .line 41
    if-nez p0, :cond_1

    .line 42
    .line 43
    const-string p0, ""

    .line 44
    .line 45
    :cond_1
    new-instance p1, Li12;

    .line 46
    .line 47
    const-string p2, "name"

    .line 48
    .line 49
    invoke-direct {p1, p2, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    invoke-static {p0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 53
    .line 54
    .line 55
    move-result p0

    .line 56
    xor-int/lit8 p0, p0, 0x1

    .line 57
    .line 58
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    new-instance p2, Li12;

    .line 63
    .line 64
    const-string v0, "matched"

    .line 65
    .line 66
    invoke-direct {p2, v0, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 67
    .line 68
    .line 69
    filled-new-array {p1, p2}, [Li12;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    invoke-static {p0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    return-object p0

    .line 78
    :cond_2
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 79
    .line 80
    const-string p1, "voice_ondevice_speaker_unavailable"

    .line 81
    .line 82
    const-string p2, "\u8fd8\u6ca1\u6709\u88c5\u8f7d\u58f0\u7eb9\u6a21\u578b"

    .line 83
    .line 84
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    throw p0
.end method

.method public final loadModel(Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;)Ljava/util/Map;
    .locals 10
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "I",
            "Ljava/lang/String;",
            ")",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation

    .line 1
    const-string v0, "voice_ondevice_model_invalid"

    .line 2
    .line 3
    const-string v1, "\u4e0d\u8ba4\u8bc6\u7684\u6a21\u578b\u7c7b\u578b\uff1a"

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    new-instance v2, Ljava/io/File;

    .line 15
    .line 16
    invoke-direct {v2, p2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {v2}, Ljava/io/File;->isDirectory()Z

    .line 20
    .line 21
    .line 22
    move-result v3

    .line 23
    if-eqz v3, :cond_c

    .line 24
    .line 25
    const/4 v3, 0x1

    .line 26
    if-gt v3, p3, :cond_0

    .line 27
    .line 28
    const/16 v4, 0x9

    .line 29
    .line 30
    if-lt p3, v4, :cond_1

    .line 31
    .line 32
    :cond_0
    const/4 p3, 0x2

    .line 33
    :cond_1
    :try_start_0
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 34
    .line 35
    .line 36
    move-result v4
    :try_end_0
    .catch Lcom/dsh/mobile/VoiceOnDeviceException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 37
    const/high16 v5, 0x41a00000    # 20.0f

    .line 38
    .line 39
    const-string v6, "cpu"

    .line 40
    .line 41
    const-string v7, "tokens.txt"

    .line 42
    .line 43
    const-string v8, "model.int8.onnx"

    .line 44
    .line 45
    const-string v9, "model.onnx"

    .line 46
    .line 47
    sparse-switch v4, :sswitch_data_0

    .line 48
    .line 49
    .line 50
    goto/16 :goto_1

    .line 51
    .line 52
    :sswitch_0
    :try_start_1
    const-string p3, "punctuation"

    .line 53
    .line 54
    invoke-virtual {p1, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    move-result p3

    .line 58
    if-eqz p3, :cond_a

    .line 59
    .line 60
    filled-new-array {v9, v8}, [Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object p3

    .line 64
    invoke-direct {p0, v2, p3}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->firstFile(Ljava/io/File;[Ljava/lang/String;)Ljava/io/File;

    .line 65
    .line 66
    .line 67
    move-result-object p3

    .line 68
    new-instance p4, Lcom/k2fsa/sherpa/onnx/OfflinePunctuationConfig;

    .line 69
    .line 70
    new-instance v1, Lfy1;

    .line 71
    .line 72
    invoke-virtual {p3}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object p3

    .line 76
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 77
    .line 78
    .line 79
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 80
    .line 81
    .line 82
    iput-object p3, v1, Lfy1;->a:Ljava/lang/String;

    .line 83
    .line 84
    iput-object v6, v1, Lfy1;->b:Ljava/lang/String;

    .line 85
    .line 86
    invoke-direct {p4}, Ljava/lang/Object;-><init>()V

    .line 87
    .line 88
    .line 89
    iput-object v1, p4, Lcom/k2fsa/sherpa/onnx/OfflinePunctuationConfig;->a:Lfy1;

    .line 90
    .line 91
    new-instance p3, Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;

    .line 92
    .line 93
    invoke-direct {p3, p4}, Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;-><init>(Lcom/k2fsa/sherpa/onnx/OfflinePunctuationConfig;)V

    .line 94
    .line 95
    .line 96
    iget-object p4, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuation:Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;

    .line 97
    .line 98
    if-eqz p4, :cond_2

    .line 99
    .line 100
    invoke-virtual {p4}, Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;->finalize()V

    .line 101
    .line 102
    .line 103
    :cond_2
    iput-object p3, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuation:Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;

    .line 104
    .line 105
    iput-object p2, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuationDir:Ljava/lang/String;

    .line 106
    .line 107
    goto/16 :goto_0

    .line 108
    .line 109
    :sswitch_1
    const-string p3, "vad"

    .line 110
    .line 111
    invoke-virtual {p1, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 112
    .line 113
    .line 114
    move-result p3

    .line 115
    if-eqz p3, :cond_a

    .line 116
    .line 117
    const-string p3, "silero_vad.onnx"

    .line 118
    .line 119
    const-string p4, "silero_vad_v5.onnx"

    .line 120
    .line 121
    filled-new-array {p3, p4}, [Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object p3

    .line 125
    invoke-direct {p0, v2, p3}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->firstFile(Ljava/io/File;[Ljava/lang/String;)Ljava/io/File;

    .line 126
    .line 127
    .line 128
    move-result-object p3

    .line 129
    new-instance p4, Lcom/k2fsa/sherpa/onnx/VadModelConfig;

    .line 130
    .line 131
    new-instance v1, Lrm2;

    .line 132
    .line 133
    invoke-virtual {p3}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object p3

    .line 137
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 138
    .line 139
    .line 140
    const v2, 0x3ecccccd    # 0.4f

    .line 141
    .line 142
    .line 143
    invoke-direct {v1, p3, v2, v5}, Lrm2;-><init>(Ljava/lang/String;FF)V

    .line 144
    .line 145
    .line 146
    invoke-direct {p4, v1}, Lcom/k2fsa/sherpa/onnx/VadModelConfig;-><init>(Lrm2;)V

    .line 147
    .line 148
    .line 149
    new-instance p3, Lcom/k2fsa/sherpa/onnx/Vad;

    .line 150
    .line 151
    invoke-direct {p3, p4}, Lcom/k2fsa/sherpa/onnx/Vad;-><init>(Lcom/k2fsa/sherpa/onnx/VadModelConfig;)V

    .line 152
    .line 153
    .line 154
    iget-object p4, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vad:Lcom/k2fsa/sherpa/onnx/Vad;

    .line 155
    .line 156
    if-eqz p4, :cond_3

    .line 157
    .line 158
    invoke-virtual {p4}, Lcom/k2fsa/sherpa/onnx/Vad;->finalize()V

    .line 159
    .line 160
    .line 161
    :cond_3
    iput-object p3, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vad:Lcom/k2fsa/sherpa/onnx/Vad;

    .line 162
    .line 163
    iput-object p2, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vadDir:Ljava/lang/String;

    .line 164
    .line 165
    goto/16 :goto_0

    .line 166
    .line 167
    :sswitch_2
    const-string v3, "asr"

    .line 168
    .line 169
    invoke-virtual {p1, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 170
    .line 171
    .line 172
    move-result v3

    .line 173
    if-eqz v3, :cond_a

    .line 174
    .line 175
    filled-new-array {v8, v9}, [Ljava/lang/String;

    .line 176
    .line 177
    .line 178
    move-result-object v1

    .line 179
    invoke-direct {p0, v2, v1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->firstFile(Ljava/io/File;[Ljava/lang/String;)Ljava/io/File;

    .line 180
    .line 181
    .line 182
    move-result-object v1

    .line 183
    filled-new-array {v7}, [Ljava/lang/String;

    .line 184
    .line 185
    .line 186
    move-result-object v3

    .line 187
    invoke-direct {p0, v2, v3}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->firstFile(Ljava/io/File;[Ljava/lang/String;)Ljava/io/File;

    .line 188
    .line 189
    .line 190
    move-result-object v2

    .line 191
    new-instance v3, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;

    .line 192
    .line 193
    new-instance v4, Luq0;

    .line 194
    .line 195
    const/4 v5, 0x4

    .line 196
    invoke-direct {v4, v5}, Luq0;-><init>(I)V

    .line 197
    .line 198
    .line 199
    new-instance v5, Lhy1;

    .line 200
    .line 201
    invoke-virtual {v1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 202
    .line 203
    .line 204
    move-result-object v1

    .line 205
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 206
    .line 207
    .line 208
    invoke-static {p4}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 209
    .line 210
    .line 211
    move-result v6

    .line 212
    if-eqz v6, :cond_4

    .line 213
    .line 214
    const-string p4, "auto"

    .line 215
    .line 216
    :cond_4
    const/16 v6, 0x8

    .line 217
    .line 218
    invoke-direct {v5, v1, p4, v6}, Lhy1;-><init>(Ljava/lang/String;Ljava/lang/String;I)V

    .line 219
    .line 220
    .line 221
    invoke-virtual {v2}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 222
    .line 223
    .line 224
    move-result-object p4

    .line 225
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 226
    .line 227
    .line 228
    new-instance v1, Lay1;

    .line 229
    .line 230
    const v2, 0x18bffbf

    .line 231
    .line 232
    .line 233
    invoke-direct {v1, v5, p3, p4, v2}, Lay1;-><init>(Lhy1;ILjava/lang/String;I)V

    .line 234
    .line 235
    .line 236
    invoke-direct {v3, v4, v1}, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;-><init>(Luq0;Lay1;)V

    .line 237
    .line 238
    .line 239
    new-instance p3, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 240
    .line 241
    invoke-direct {p3, v3}, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;-><init>(Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;)V

    .line 242
    .line 243
    .line 244
    iget-object p4, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->asr:Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 245
    .line 246
    if-eqz p4, :cond_5

    .line 247
    .line 248
    invoke-virtual {p4}, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->finalize()V

    .line 249
    .line 250
    .line 251
    :cond_5
    iput-object p3, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->asr:Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 252
    .line 253
    iput-object p2, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->asrDir:Ljava/lang/String;

    .line 254
    .line 255
    goto/16 :goto_0

    .line 256
    .line 257
    :sswitch_3
    const-string p3, "speaker-embedding"

    .line 258
    .line 259
    invoke-virtual {p1, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 260
    .line 261
    .line 262
    move-result p3

    .line 263
    if-eqz p3, :cond_a

    .line 264
    .line 265
    const-string p3, "*.onnx"

    .line 266
    .line 267
    filled-new-array {v9, p3}, [Ljava/lang/String;

    .line 268
    .line 269
    .line 270
    move-result-object p3

    .line 271
    invoke-direct {p0, v2, p3}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->firstFile(Ljava/io/File;[Ljava/lang/String;)Ljava/io/File;

    .line 272
    .line 273
    .line 274
    move-result-object p3

    .line 275
    new-instance p4, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractorConfig;

    .line 276
    .line 277
    invoke-virtual {p3}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 278
    .line 279
    .line 280
    move-result-object p3

    .line 281
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 282
    .line 283
    .line 284
    invoke-direct {p4, p3}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractorConfig;-><init>(Ljava/lang/String;)V

    .line 285
    .line 286
    .line 287
    new-instance p3, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;

    .line 288
    .line 289
    invoke-direct {p3, p4}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;-><init>(Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractorConfig;)V

    .line 290
    .line 291
    .line 292
    invoke-virtual {p3}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;->c()I

    .line 293
    .line 294
    .line 295
    move-result p4

    .line 296
    if-lez p4, :cond_8

    .line 297
    .line 298
    new-instance v1, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;

    .line 299
    .line 300
    invoke-direct {v1, p4}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;-><init>(I)V

    .line 301
    .line 302
    .line 303
    iget-object v2, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speaker:Lcom/dsh/mobile/SpeakerState;

    .line 304
    .line 305
    if-eqz v2, :cond_6

    .line 306
    .line 307
    invoke-virtual {v2}, Lcom/dsh/mobile/SpeakerState;->getExtractor()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;

    .line 308
    .line 309
    .line 310
    move-result-object v2

    .line 311
    if-eqz v2, :cond_6

    .line 312
    .line 313
    invoke-virtual {v2}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;->finalize()V

    .line 314
    .line 315
    .line 316
    :cond_6
    iget-object v2, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speaker:Lcom/dsh/mobile/SpeakerState;

    .line 317
    .line 318
    if-eqz v2, :cond_7

    .line 319
    .line 320
    invoke-virtual {v2}, Lcom/dsh/mobile/SpeakerState;->getManager()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;

    .line 321
    .line 322
    .line 323
    move-result-object v2

    .line 324
    if-eqz v2, :cond_7

    .line 325
    .line 326
    invoke-virtual {v2}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->finalize()V

    .line 327
    .line 328
    .line 329
    :cond_7
    new-instance v2, Lcom/dsh/mobile/SpeakerState;

    .line 330
    .line 331
    invoke-direct {v2, p3, v1, p4}, Lcom/dsh/mobile/SpeakerState;-><init>(Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;I)V

    .line 332
    .line 333
    .line 334
    iput-object v2, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speaker:Lcom/dsh/mobile/SpeakerState;

    .line 335
    .line 336
    iput-object p2, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speakerDir:Ljava/lang/String;

    .line 337
    .line 338
    goto/16 :goto_0

    .line 339
    .line 340
    :cond_8
    invoke-virtual {p3}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;->finalize()V

    .line 341
    .line 342
    .line 343
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 344
    .line 345
    const-string p2, "\u58f0\u7eb9\u6a21\u578b\u7ef4\u5ea6\u975e\u6cd5"

    .line 346
    .line 347
    invoke-direct {p0, v0, p2}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 348
    .line 349
    .line 350
    throw p0

    .line 351
    :sswitch_4
    const-string p4, "asr-stream"

    .line 352
    .line 353
    invoke-virtual {p1, p4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 354
    .line 355
    .line 356
    move-result p4

    .line 357
    if-eqz p4, :cond_a

    .line 358
    .line 359
    new-instance p4, Lvz1;

    .line 360
    .line 361
    invoke-direct {p4}, Lvz1;-><init>()V

    .line 362
    .line 363
    .line 364
    const-string v1, "encoder-epoch-99-avg-1.int8.onnx"

    .line 365
    .line 366
    invoke-static {v2, v1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->loadModel$pathOf(Ljava/io/File;Ljava/lang/String;)Ljava/lang/String;

    .line 367
    .line 368
    .line 369
    move-result-object v1

    .line 370
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 371
    .line 372
    .line 373
    iput-object v1, p4, Lvz1;->a:Ljava/lang/String;

    .line 374
    .line 375
    const-string v1, "decoder-epoch-99-avg-1.int8.onnx"

    .line 376
    .line 377
    invoke-static {v2, v1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->loadModel$pathOf(Ljava/io/File;Ljava/lang/String;)Ljava/lang/String;

    .line 378
    .line 379
    .line 380
    move-result-object v1

    .line 381
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 382
    .line 383
    .line 384
    iput-object v1, p4, Lvz1;->b:Ljava/lang/String;

    .line 385
    .line 386
    const-string v1, "joiner-epoch-99-avg-1.int8.onnx"

    .line 387
    .line 388
    invoke-static {v2, v1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->loadModel$pathOf(Ljava/io/File;Ljava/lang/String;)Ljava/lang/String;

    .line 389
    .line 390
    .line 391
    move-result-object v1

    .line 392
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 393
    .line 394
    .line 395
    iput-object v1, p4, Lvz1;->c:Ljava/lang/String;

    .line 396
    .line 397
    new-instance v1, Lrz1;

    .line 398
    .line 399
    invoke-direct {v1}, Lrz1;-><init>()V

    .line 400
    .line 401
    .line 402
    iput-object p4, v1, Lrz1;->a:Lvz1;

    .line 403
    .line 404
    invoke-static {v2, v7}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->loadModel$pathOf(Ljava/io/File;Ljava/lang/String;)Ljava/lang/String;

    .line 405
    .line 406
    .line 407
    move-result-object p4

    .line 408
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 409
    .line 410
    .line 411
    iput-object p4, v1, Lrz1;->f:Ljava/lang/String;

    .line 412
    .line 413
    iput p3, v1, Lrz1;->g:I

    .line 414
    .line 415
    iput-object v6, v1, Lrz1;->h:Ljava/lang/String;

    .line 416
    .line 417
    const-string p3, "zipformer"

    .line 418
    .line 419
    iput-object p3, v1, Lrz1;->i:Ljava/lang/String;

    .line 420
    .line 421
    new-instance p3, Lmm0;

    .line 422
    .line 423
    invoke-direct {p3}, Lmm0;-><init>()V

    .line 424
    .line 425
    .line 426
    new-instance p4, Lnm0;

    .line 427
    .line 428
    const v2, 0x4019999a    # 2.4f

    .line 429
    .line 430
    .line 431
    const/4 v4, 0x0

    .line 432
    const/4 v6, 0x0

    .line 433
    invoke-direct {p4, v2, v6, v4}, Lnm0;-><init>(FFZ)V

    .line 434
    .line 435
    .line 436
    iput-object p4, p3, Lmm0;->a:Lnm0;

    .line 437
    .line 438
    new-instance p4, Lnm0;

    .line 439
    .line 440
    const v2, 0x3f99999a    # 1.2f

    .line 441
    .line 442
    .line 443
    invoke-direct {p4, v2, v6, v3}, Lnm0;-><init>(FFZ)V

    .line 444
    .line 445
    .line 446
    iput-object p4, p3, Lmm0;->b:Lnm0;

    .line 447
    .line 448
    new-instance p4, Lnm0;

    .line 449
    .line 450
    invoke-direct {p4, v6, v5, v4}, Lnm0;-><init>(FFZ)V

    .line 451
    .line 452
    .line 453
    iput-object p4, p3, Lmm0;->c:Lnm0;

    .line 454
    .line 455
    new-instance p4, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;

    .line 456
    .line 457
    invoke-direct {p4}, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;-><init>()V

    .line 458
    .line 459
    .line 460
    new-instance v2, Luq0;

    .line 461
    .line 462
    const/4 v3, 0x7

    .line 463
    invoke-direct {v2, v3}, Luq0;-><init>(I)V

    .line 464
    .line 465
    .line 466
    const/16 v3, 0x3e80

    .line 467
    .line 468
    iput v3, v2, Luq0;->a:I

    .line 469
    .line 470
    const/16 v3, 0x50

    .line 471
    .line 472
    iput v3, v2, Luq0;->b:I

    .line 473
    .line 474
    iput-object v2, p4, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->a:Luq0;

    .line 475
    .line 476
    iput-object v1, p4, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->b:Lrz1;

    .line 477
    .line 478
    iput-object p3, p4, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->f:Lmm0;

    .line 479
    .line 480
    const-string p3, "greedy_search"

    .line 481
    .line 482
    iput-object p3, p4, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->g:Ljava/lang/String;

    .line 483
    .line 484
    new-instance p3, Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 485
    .line 486
    invoke-direct {p3, p4}, Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;-><init>(Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;)V

    .line 487
    .line 488
    .line 489
    iget-object p4, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->online:Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 490
    .line 491
    if-eqz p4, :cond_9

    .line 492
    .line 493
    invoke-virtual {p4}, Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;->finalize()V

    .line 494
    .line 495
    .line 496
    :cond_9
    iput-object p3, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->online:Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 497
    .line 498
    iput-object p2, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->onlineDir:Ljava/lang/String;
    :try_end_1
    .catch Lcom/dsh/mobile/VoiceOnDeviceException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 499
    .line 500
    :goto_0
    new-instance p0, Li12;

    .line 501
    .line 502
    const-string p3, "type"

    .line 503
    .line 504
    invoke-direct {p0, p3, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 505
    .line 506
    .line 507
    new-instance p1, Li12;

    .line 508
    .line 509
    const-string p3, "dir"

    .line 510
    .line 511
    invoke-direct {p1, p3, p2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 512
    .line 513
    .line 514
    filled-new-array {p0, p1}, [Li12;

    .line 515
    .line 516
    .line 517
    move-result-object p0

    .line 518
    invoke-static {p0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 519
    .line 520
    .line 521
    move-result-object p0

    .line 522
    return-object p0

    .line 523
    :cond_a
    :goto_1
    :try_start_2
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 524
    .line 525
    const-string p2, "voice_ondevice_unsupported"

    .line 526
    .line 527
    invoke-virtual {v1, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 528
    .line 529
    .line 530
    move-result-object p3

    .line 531
    invoke-direct {p0, p2, p3}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 532
    .line 533
    .line 534
    throw p0
    :try_end_2
    .catch Lcom/dsh/mobile/VoiceOnDeviceException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 535
    :catchall_0
    move-exception p0

    .line 536
    new-instance p2, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 537
    .line 538
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 539
    .line 540
    .line 541
    move-result-object p3

    .line 542
    if-eqz p3, :cond_b

    .line 543
    .line 544
    move-object p0, p3

    .line 545
    :cond_b
    new-instance p3, Ljava/lang/StringBuilder;

    .line 546
    .line 547
    invoke-direct {p3, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 548
    .line 549
    .line 550
    const-string p1, " \u6a21\u578b\u88c5\u8f7d\u5931\u8d25\uff1a"

    .line 551
    .line 552
    invoke-virtual {p3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 553
    .line 554
    .line 555
    invoke-virtual {p3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 556
    .line 557
    .line 558
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 559
    .line 560
    .line 561
    move-result-object p0

    .line 562
    invoke-direct {p2, v0, p0}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 563
    .line 564
    .line 565
    throw p2

    .line 566
    :catch_0
    move-exception p0

    .line 567
    throw p0

    .line 568
    :cond_c
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 569
    .line 570
    const-string p1, "\u6a21\u578b\u76ee\u5f55\u4e0d\u5b58\u5728\uff1a"

    .line 571
    .line 572
    invoke-virtual {p1, p2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 573
    .line 574
    .line 575
    move-result-object p1

    .line 576
    const-string p2, "voice_ondevice_model_missing"

    .line 577
    .line 578
    invoke-direct {p0, p2, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 579
    .line 580
    .line 581
    throw p0

    .line 582
    nop

    .line 583
    :sswitch_data_0
    .sparse-switch
        -0x7bda9093 -> :sswitch_4
        -0x669f28f7 -> :sswitch_3
        0x17a80 -> :sswitch_2
        0x1c719 -> :sswitch_1
        0x70a2095a -> :sswitch_0
    .end sparse-switch
.end method

.method public final punctuate(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuation:Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;

    .line 5
    .line 6
    if-eqz p0, :cond_1

    .line 7
    .line 8
    :try_start_0
    invoke-virtual {p0, p1}, Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 12
    goto :goto_0

    .line 13
    :catchall_0
    move-exception p0

    .line 14
    new-instance v0, Lye2;

    .line 15
    .line 16
    invoke-direct {v0, p0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 17
    .line 18
    .line 19
    move-object p0, v0

    .line 20
    :goto_0
    invoke-static {p0}, Lze2;->a(Ljava/lang/Object;)Ljava/lang/Throwable;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    if-nez v0, :cond_0

    .line 25
    .line 26
    move-object p1, p0

    .line 27
    :cond_0
    check-cast p1, Ljava/lang/String;

    .line 28
    .line 29
    return-object p1

    .line 30
    :cond_1
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 31
    .line 32
    const-string p1, "voice_ondevice_model_missing"

    .line 33
    .line 34
    const-string v0, "\u8fd8\u6ca1\u6709\u88c5\u8f7d\u6807\u70b9\u6a21\u578b"

    .line 35
    .line 36
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    throw p0
.end method

.method public final startStream(Ljava/lang/String;Z)Lcom/dsh/mobile/VoiceStreamSession;
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v6, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->online:Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 5
    .line 6
    const-string v0, "auto"

    .line 7
    .line 8
    if-eqz v6, :cond_1

    .line 9
    .line 10
    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-virtual {p0}, Ljava/util/UUID;->toString()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    invoke-static {p1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    if-eqz p0, :cond_0

    .line 26
    .line 27
    move-object v2, v0

    .line 28
    goto :goto_0

    .line 29
    :cond_0
    move-object v2, p1

    .line 30
    :goto_0
    invoke-static {v6}, Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;->a(Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;)Lcom/k2fsa/sherpa/onnx/OnlineStream;

    .line 31
    .line 32
    .line 33
    move-result-object v7

    .line 34
    new-instance v0, Lcom/dsh/mobile/VoiceStreamSession;

    .line 35
    .line 36
    const/4 v4, 0x0

    .line 37
    const/4 v5, 0x0

    .line 38
    move v3, p2

    .line 39
    invoke-direct/range {v0 .. v7}, Lcom/dsh/mobile/VoiceStreamSession;-><init>(Ljava/lang/String;Ljava/lang/String;ZLcom/k2fsa/sherpa/onnx/OfflineRecognizer;Lcom/k2fsa/sherpa/onnx/Vad;Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;Lcom/k2fsa/sherpa/onnx/OnlineStream;)V

    .line 40
    .line 41
    .line 42
    return-object v0

    .line 43
    :cond_1
    move v3, p2

    .line 44
    iget-object v5, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->asr:Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 45
    .line 46
    const-string p2, "voice_ondevice_model_missing"

    .line 47
    .line 48
    if-eqz v5, :cond_4

    .line 49
    .line 50
    iget-object v6, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vad:Lcom/k2fsa/sherpa/onnx/Vad;

    .line 51
    .line 52
    if-eqz v6, :cond_3

    .line 53
    .line 54
    invoke-virtual {v6}, Lcom/k2fsa/sherpa/onnx/Vad;->g()V

    .line 55
    .line 56
    .line 57
    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-virtual {p0}, Ljava/util/UUID;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 66
    .line 67
    .line 68
    invoke-static {p1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 69
    .line 70
    .line 71
    move-result p0

    .line 72
    if-eqz p0, :cond_2

    .line 73
    .line 74
    move-object p1, v0

    .line 75
    :cond_2
    new-instance v1, Lcom/dsh/mobile/VoiceStreamSession;

    .line 76
    .line 77
    const/4 v7, 0x0

    .line 78
    const/4 v8, 0x0

    .line 79
    move v4, v3

    .line 80
    move-object v3, p1

    .line 81
    invoke-direct/range {v1 .. v8}, Lcom/dsh/mobile/VoiceStreamSession;-><init>(Ljava/lang/String;Ljava/lang/String;ZLcom/k2fsa/sherpa/onnx/OfflineRecognizer;Lcom/k2fsa/sherpa/onnx/Vad;Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;Lcom/k2fsa/sherpa/onnx/OnlineStream;)V

    .line 82
    .line 83
    .line 84
    return-object v1

    .line 85
    :cond_3
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 86
    .line 87
    const-string p1, "\u8fd8\u6ca1\u6709\u88c5\u8f7d VAD \u6a21\u578b"

    .line 88
    .line 89
    invoke-direct {p0, p2, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    throw p0

    .line 93
    :cond_4
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 94
    .line 95
    const-string p1, "\u8fd8\u6ca1\u6709\u88c5\u8f7d\u8bc6\u522b\u6a21\u578b"

    .line 96
    .line 97
    invoke-direct {p0, p2, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 98
    .line 99
    .line 100
    throw p0
.end method

.method public final startVadSession()Lcom/dsh/mobile/VadSession;
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vad:Lcom/k2fsa/sherpa/onnx/Vad;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/k2fsa/sherpa/onnx/Vad;->g()V

    .line 6
    .line 7
    .line 8
    new-instance p0, Lcom/dsh/mobile/VadSession;

    .line 9
    .line 10
    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {v0}, Ljava/util/UUID;->toString()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    invoke-direct {p0, v0}, Lcom/dsh/mobile/VadSession;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-object p0

    .line 25
    :cond_0
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 26
    .line 27
    const-string v0, "voice_ondevice_model_missing"

    .line 28
    .line 29
    const-string v1, "\u8fd8\u6ca1\u6709\u88c5\u8f7d VAD \u6a21\u578b"

    .line 30
    .line 31
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    throw p0
.end method

.method public final status()Ljava/util/Map;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->asr:Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 7
    .line 8
    const-string v2, "dir"

    .line 9
    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->asrDir:Ljava/lang/String;

    .line 13
    .line 14
    new-instance v3, Li12;

    .line 15
    .line 16
    invoke-direct {v3, v2, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    const/4 v1, 0x2

    .line 20
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    new-instance v4, Li12;

    .line 25
    .line 26
    const-string v5, "threads"

    .line 27
    .line 28
    invoke-direct {v4, v5, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    filled-new-array {v3, v4}, [Li12;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    invoke-static {v1}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    const-string v3, "asr"

    .line 40
    .line 41
    invoke-interface {v0, v3, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->online:Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 45
    .line 46
    if-eqz v1, :cond_1

    .line 47
    .line 48
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->onlineDir:Ljava/lang/String;

    .line 49
    .line 50
    invoke-static {v2, v1}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 51
    .line 52
    .line 53
    move-result-object v1

    .line 54
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    const-string v3, "asr-stream"

    .line 58
    .line 59
    invoke-interface {v0, v3, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    :cond_1
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vad:Lcom/k2fsa/sherpa/onnx/Vad;

    .line 63
    .line 64
    if-eqz v1, :cond_2

    .line 65
    .line 66
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vadDir:Ljava/lang/String;

    .line 67
    .line 68
    invoke-static {v2, v1}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 69
    .line 70
    .line 71
    move-result-object v1

    .line 72
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    .line 74
    .line 75
    const-string v3, "vad"

    .line 76
    .line 77
    invoke-interface {v0, v3, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    :cond_2
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuation:Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;

    .line 81
    .line 82
    if-eqz v1, :cond_3

    .line 83
    .line 84
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuationDir:Ljava/lang/String;

    .line 85
    .line 86
    invoke-static {v2, v1}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 87
    .line 88
    .line 89
    move-result-object v1

    .line 90
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 91
    .line 92
    .line 93
    const-string v3, "punctuation"

    .line 94
    .line 95
    invoke-interface {v0, v3, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    :cond_3
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speaker:Lcom/dsh/mobile/SpeakerState;

    .line 99
    .line 100
    if-eqz v1, :cond_4

    .line 101
    .line 102
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speakerDir:Ljava/lang/String;

    .line 103
    .line 104
    new-instance v3, Li12;

    .line 105
    .line 106
    invoke-direct {v3, v2, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 107
    .line 108
    .line 109
    invoke-virtual {v1}, Lcom/dsh/mobile/SpeakerState;->getDim()I

    .line 110
    .line 111
    .line 112
    move-result p0

    .line 113
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 114
    .line 115
    .line 116
    move-result-object p0

    .line 117
    new-instance v1, Li12;

    .line 118
    .line 119
    const-string v2, "dim"

    .line 120
    .line 121
    invoke-direct {v1, v2, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 122
    .line 123
    .line 124
    filled-new-array {v3, v1}, [Li12;

    .line 125
    .line 126
    .line 127
    move-result-object p0

    .line 128
    invoke-static {p0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 129
    .line 130
    .line 131
    move-result-object p0

    .line 132
    const-string v1, "speaker-embedding"

    .line 133
    .line 134
    invoke-interface {v0, v1, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 135
    .line 136
    .line 137
    :cond_4
    :try_start_0
    sget-object p0, Lx43;->a:Lcom/k2fsa/sherpa/onnx/VersionInfo$Companion;

    .line 138
    .line 139
    invoke-virtual {p0}, Lcom/k2fsa/sherpa/onnx/VersionInfo$Companion;->getVersionStr2()Ljava/lang/String;

    .line 140
    .line 141
    .line 142
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 143
    goto :goto_0

    .line 144
    :catchall_0
    move-exception p0

    .line 145
    new-instance v1, Lye2;

    .line 146
    .line 147
    invoke-direct {v1, p0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 148
    .line 149
    .line 150
    move-object p0, v1

    .line 151
    :goto_0
    invoke-static {p0}, Lze2;->a(Ljava/lang/Object;)Ljava/lang/Throwable;

    .line 152
    .line 153
    .line 154
    move-result-object v1

    .line 155
    if-eqz v1, :cond_5

    .line 156
    .line 157
    const-string p0, ""

    .line 158
    .line 159
    :cond_5
    check-cast p0, Ljava/lang/String;

    .line 160
    .line 161
    new-instance v1, Li12;

    .line 162
    .line 163
    const-string v2, "models"

    .line 164
    .line 165
    invoke-direct {v1, v2, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 166
    .line 167
    .line 168
    new-instance v0, Li12;

    .line 169
    .line 170
    const-string v2, "runtime"

    .line 171
    .line 172
    invoke-direct {v0, v2, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 173
    .line 174
    .line 175
    filled-new-array {v1, v0}, [Li12;

    .line 176
    .line 177
    .line 178
    move-result-object p0

    .line 179
    invoke-static {p0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 180
    .line 181
    .line 182
    move-result-object p0

    .line 183
    return-object p0
.end method

.method public final stopVadSession(Lcom/dsh/mobile/VadSession;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vad:Lcom/k2fsa/sherpa/onnx/Vad;

    .line 5
    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0}, Lcom/k2fsa/sherpa/onnx/Vad;->g()V

    .line 9
    .line 10
    .line 11
    :cond_0
    return-void
.end method

.method public final transcribeFile(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ")",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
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
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->asr:Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 8
    .line 9
    if-eqz v1, :cond_1

    .line 10
    .line 11
    sget-object p2, Lcom/dsh/mobile/VoicePcm;->INSTANCE:Lcom/dsh/mobile/VoicePcm;

    .line 12
    .line 13
    new-instance v0, Ljava/io/File;

    .line 14
    .line 15
    invoke-direct {v0, p1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p2, v0}, Lcom/dsh/mobile/VoicePcm;->readAudio(Ljava/io/File;)Lcom/dsh/mobile/VoiceAudio;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceAudio;->getSamples()[F

    .line 23
    .line 24
    .line 25
    move-result-object p2

    .line 26
    array-length p2, p2

    .line 27
    if-eqz p2, :cond_0

    .line 28
    .line 29
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceAudio;->getSamples()[F

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    const/4 v4, 0x4

    .line 34
    const/4 v5, 0x0

    .line 35
    const/4 v3, 0x0

    .line 36
    move-object v0, p0

    .line 37
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->decode$default(Lcom/dsh/mobile/VoiceOnDeviceEngine;Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;[FLjava/lang/String;ILjava/lang/Object;)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    const/4 p2, 0x1

    .line 42
    invoke-direct {v0, p0, p2}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->applyPunctuation(Ljava/lang/String;Z)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    new-instance p2, Li12;

    .line 47
    .line 48
    const-string v1, "text"

    .line 49
    .line 50
    invoke-direct {p2, v1, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 51
    .line 52
    .line 53
    iget-object p0, v0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->lastLang:Ljava/lang/String;

    .line 54
    .line 55
    new-instance v0, Li12;

    .line 56
    .line 57
    const-string v1, "lang"

    .line 58
    .line 59
    invoke-direct {v0, v1, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceAudio;->getDurationMs()J

    .line 63
    .line 64
    .line 65
    move-result-wide p0

    .line 66
    invoke-static {p0, p1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    new-instance p1, Li12;

    .line 71
    .line 72
    const-string v1, "durationMs"

    .line 73
    .line 74
    invoke-direct {p1, v1, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    filled-new-array {p2, v0, p1}, [Li12;

    .line 78
    .line 79
    .line 80
    move-result-object p0

    .line 81
    invoke-static {p0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 82
    .line 83
    .line 84
    move-result-object p0

    .line 85
    return-object p0

    .line 86
    :cond_0
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 87
    .line 88
    const-string p1, "voice_ondevice_audio_invalid"

    .line 89
    .line 90
    const-string p2, "\u97f3\u9891\u662f\u7a7a\u7684"

    .line 91
    .line 92
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    throw p0

    .line 96
    :cond_1
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 97
    .line 98
    const-string p1, "voice_ondevice_model_missing"

    .line 99
    .line 100
    const-string p2, "\u8fd8\u6ca1\u6709\u88c5\u8f7d\u8bc6\u522b\u6a21\u578b"

    .line 101
    .line 102
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    throw p0
.end method

.method public final unloadModel(Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x0

    .line 9
    if-nez v0, :cond_7

    .line 10
    .line 11
    const-string v0, "all"

    .line 12
    .line 13
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_7

    .line 18
    .line 19
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    sparse-switch v0, :sswitch_data_0

    .line 24
    .line 25
    .line 26
    goto/16 :goto_0

    .line 27
    .line 28
    :sswitch_0
    const-string v0, "punctuation"

    .line 29
    .line 30
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    if-eqz v0, :cond_6

    .line 35
    .line 36
    iget-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuation:Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;

    .line 37
    .line 38
    if-eqz p1, :cond_0

    .line 39
    .line 40
    invoke-virtual {p1}, Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;->finalize()V

    .line 41
    .line 42
    .line 43
    :cond_0
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuation:Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;

    .line 44
    .line 45
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuationDir:Ljava/lang/String;

    .line 46
    .line 47
    return-void

    .line 48
    :sswitch_1
    const-string v0, "vad"

    .line 49
    .line 50
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result v0

    .line 54
    if-eqz v0, :cond_6

    .line 55
    .line 56
    iget-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vad:Lcom/k2fsa/sherpa/onnx/Vad;

    .line 57
    .line 58
    if-eqz p1, :cond_1

    .line 59
    .line 60
    invoke-virtual {p1}, Lcom/k2fsa/sherpa/onnx/Vad;->finalize()V

    .line 61
    .line 62
    .line 63
    :cond_1
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vad:Lcom/k2fsa/sherpa/onnx/Vad;

    .line 64
    .line 65
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vadDir:Ljava/lang/String;

    .line 66
    .line 67
    return-void

    .line 68
    :sswitch_2
    const-string v0, "asr"

    .line 69
    .line 70
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 71
    .line 72
    .line 73
    move-result v0

    .line 74
    if-eqz v0, :cond_6

    .line 75
    .line 76
    iget-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->asr:Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 77
    .line 78
    if-eqz p1, :cond_2

    .line 79
    .line 80
    invoke-virtual {p1}, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->finalize()V

    .line 81
    .line 82
    .line 83
    :cond_2
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->asr:Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 84
    .line 85
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->asrDir:Ljava/lang/String;

    .line 86
    .line 87
    return-void

    .line 88
    :sswitch_3
    const-string v0, "speaker-embedding"

    .line 89
    .line 90
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    if-eqz v0, :cond_6

    .line 95
    .line 96
    iget-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speaker:Lcom/dsh/mobile/SpeakerState;

    .line 97
    .line 98
    if-eqz p1, :cond_3

    .line 99
    .line 100
    invoke-virtual {p1}, Lcom/dsh/mobile/SpeakerState;->getExtractor()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;

    .line 101
    .line 102
    .line 103
    move-result-object p1

    .line 104
    if-eqz p1, :cond_3

    .line 105
    .line 106
    invoke-virtual {p1}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;->finalize()V

    .line 107
    .line 108
    .line 109
    :cond_3
    iget-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speaker:Lcom/dsh/mobile/SpeakerState;

    .line 110
    .line 111
    if-eqz p1, :cond_4

    .line 112
    .line 113
    invoke-virtual {p1}, Lcom/dsh/mobile/SpeakerState;->getManager()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;

    .line 114
    .line 115
    .line 116
    move-result-object p1

    .line 117
    if-eqz p1, :cond_4

    .line 118
    .line 119
    invoke-virtual {p1}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->finalize()V

    .line 120
    .line 121
    .line 122
    :cond_4
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speaker:Lcom/dsh/mobile/SpeakerState;

    .line 123
    .line 124
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speakerDir:Ljava/lang/String;

    .line 125
    .line 126
    return-void

    .line 127
    :sswitch_4
    const-string v0, "asr-stream"

    .line 128
    .line 129
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 130
    .line 131
    .line 132
    move-result v0

    .line 133
    if-eqz v0, :cond_6

    .line 134
    .line 135
    iget-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->online:Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 136
    .line 137
    if-eqz p1, :cond_5

    .line 138
    .line 139
    invoke-virtual {p1}, Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;->finalize()V

    .line 140
    .line 141
    .line 142
    :cond_5
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->online:Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 143
    .line 144
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->onlineDir:Ljava/lang/String;

    .line 145
    .line 146
    return-void

    .line 147
    :cond_6
    :goto_0
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 148
    .line 149
    const-string v0, "\u4e0d\u8ba4\u8bc6\u7684\u6a21\u578b\u7c7b\u578b\uff1a"

    .line 150
    .line 151
    invoke-virtual {v0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 152
    .line 153
    .line 154
    move-result-object p1

    .line 155
    const-string v0, "voice_ondevice_unsupported"

    .line 156
    .line 157
    invoke-direct {p0, v0, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 158
    .line 159
    .line 160
    throw p0

    .line 161
    :cond_7
    iget-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->asr:Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 162
    .line 163
    if-eqz p1, :cond_8

    .line 164
    .line 165
    invoke-virtual {p1}, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->finalize()V

    .line 166
    .line 167
    .line 168
    :cond_8
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->asr:Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 169
    .line 170
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->asrDir:Ljava/lang/String;

    .line 171
    .line 172
    iget-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->online:Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 173
    .line 174
    if-eqz p1, :cond_9

    .line 175
    .line 176
    invoke-virtual {p1}, Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;->finalize()V

    .line 177
    .line 178
    .line 179
    :cond_9
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->online:Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 180
    .line 181
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->onlineDir:Ljava/lang/String;

    .line 182
    .line 183
    iget-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vad:Lcom/k2fsa/sherpa/onnx/Vad;

    .line 184
    .line 185
    if-eqz p1, :cond_a

    .line 186
    .line 187
    invoke-virtual {p1}, Lcom/k2fsa/sherpa/onnx/Vad;->finalize()V

    .line 188
    .line 189
    .line 190
    :cond_a
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vad:Lcom/k2fsa/sherpa/onnx/Vad;

    .line 191
    .line 192
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->vadDir:Ljava/lang/String;

    .line 193
    .line 194
    iget-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuation:Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;

    .line 195
    .line 196
    if-eqz p1, :cond_b

    .line 197
    .line 198
    invoke-virtual {p1}, Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;->finalize()V

    .line 199
    .line 200
    .line 201
    :cond_b
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuation:Lcom/k2fsa/sherpa/onnx/OfflinePunctuation;

    .line 202
    .line 203
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuationDir:Ljava/lang/String;

    .line 204
    .line 205
    iget-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speaker:Lcom/dsh/mobile/SpeakerState;

    .line 206
    .line 207
    if-eqz p1, :cond_c

    .line 208
    .line 209
    invoke-virtual {p1}, Lcom/dsh/mobile/SpeakerState;->getExtractor()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;

    .line 210
    .line 211
    .line 212
    move-result-object p1

    .line 213
    if-eqz p1, :cond_c

    .line 214
    .line 215
    invoke-virtual {p1}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;->finalize()V

    .line 216
    .line 217
    .line 218
    :cond_c
    iget-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speaker:Lcom/dsh/mobile/SpeakerState;

    .line 219
    .line 220
    if-eqz p1, :cond_d

    .line 221
    .line 222
    invoke-virtual {p1}, Lcom/dsh/mobile/SpeakerState;->getManager()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;

    .line 223
    .line 224
    .line 225
    move-result-object p1

    .line 226
    if-eqz p1, :cond_d

    .line 227
    .line 228
    invoke-virtual {p1}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->finalize()V

    .line 229
    .line 230
    .line 231
    :cond_d
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speaker:Lcom/dsh/mobile/SpeakerState;

    .line 232
    .line 233
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speakerDir:Ljava/lang/String;

    .line 234
    .line 235
    return-void

    .line 236
    nop

    .line 237
    :sswitch_data_0
    .sparse-switch
        -0x7bda9093 -> :sswitch_4
        -0x669f28f7 -> :sswitch_3
        0x17a80 -> :sswitch_2
        0x1c719 -> :sswitch_1
        0x70a2095a -> :sswitch_0
    .end sparse-switch
.end method

.method public final verifySpeaker(Ljava/lang/String;Ljava/lang/String;F)Ljava/util/Map;
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "F)",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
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
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceEngine;->speaker:Lcom/dsh/mobile/SpeakerState;

    .line 8
    .line 9
    const-string v1, "voice_ondevice_speaker_unavailable"

    .line 10
    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    invoke-virtual {v0}, Lcom/dsh/mobile/SpeakerState;->getManager()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-virtual {v2, p2}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->b(Ljava/lang/String;)Z

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    if-eqz v2, :cond_0

    .line 22
    .line 23
    new-instance v1, Ljava/io/File;

    .line 24
    .line 25
    invoke-direct {v1, p1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->embeddingOf(Lcom/dsh/mobile/SpeakerState;Ljava/io/File;)[F

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-virtual {v0}, Lcom/dsh/mobile/SpeakerState;->getManager()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    invoke-virtual {p1, p2, p0, p3}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->d(Ljava/lang/String;[FF)Z

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    new-instance p1, Li12;

    .line 45
    .line 46
    const-string p3, "matched"

    .line 47
    .line 48
    invoke-direct {p1, p3, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 49
    .line 50
    .line 51
    new-instance p0, Li12;

    .line 52
    .line 53
    const-string p3, "name"

    .line 54
    .line 55
    invoke-direct {p0, p3, p2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    filled-new-array {p1, p0}, [Li12;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    invoke-static {p0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    return-object p0

    .line 67
    :cond_0
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 68
    .line 69
    const-string p1, "\u8fd8\u6ca1\u6709\u767b\u8bb0\u8fc7 "

    .line 70
    .line 71
    const-string p3, " \u7684\u58f0\u7eb9"

    .line 72
    .line 73
    invoke-static {p1, p2, p3}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object p1

    .line 77
    invoke-direct {p0, v1, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    throw p0

    .line 81
    :cond_1
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 82
    .line 83
    const-string p1, "\u8fd8\u6ca1\u6709\u88c5\u8f7d\u58f0\u7eb9\u6a21\u578b"

    .line 84
    .line 85
    invoke-direct {p0, v1, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    throw p0
.end method
