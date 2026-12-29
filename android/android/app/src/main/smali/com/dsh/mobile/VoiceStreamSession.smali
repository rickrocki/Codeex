.class public final Lcom/dsh/mobile/VoiceStreamSession;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final finalText:Ljava/lang/StringBuilder;

.field private final id:Ljava/lang/String;

.field private final lang:Ljava/lang/String;

.field private lastPartialAt:J

.field private lastPartialText:Ljava/lang/String;

.field private final online:Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

.field private final onlineStream:Lcom/k2fsa/sherpa/onnx/OnlineStream;

.field private final punctuate:Z

.field private final recognizer:Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

.field private final rolling:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "Ljava/lang/Float;",
            ">;"
        }
    .end annotation
.end field

.field private final vad:Lcom/k2fsa/sherpa/onnx/Vad;


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;ZLcom/k2fsa/sherpa/onnx/OfflineRecognizer;Lcom/k2fsa/sherpa/onnx/Vad;Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;Lcom/k2fsa/sherpa/onnx/OnlineStream;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/dsh/mobile/VoiceStreamSession;->id:Ljava/lang/String;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/dsh/mobile/VoiceStreamSession;->lang:Ljava/lang/String;

    .line 13
    .line 14
    iput-boolean p3, p0, Lcom/dsh/mobile/VoiceStreamSession;->punctuate:Z

    .line 15
    .line 16
    iput-object p4, p0, Lcom/dsh/mobile/VoiceStreamSession;->recognizer:Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 17
    .line 18
    iput-object p5, p0, Lcom/dsh/mobile/VoiceStreamSession;->vad:Lcom/k2fsa/sherpa/onnx/Vad;

    .line 19
    .line 20
    iput-object p6, p0, Lcom/dsh/mobile/VoiceStreamSession;->online:Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 21
    .line 22
    iput-object p7, p0, Lcom/dsh/mobile/VoiceStreamSession;->onlineStream:Lcom/k2fsa/sherpa/onnx/OnlineStream;

    .line 23
    .line 24
    new-instance p1, Ljava/util/ArrayList;

    .line 25
    .line 26
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 27
    .line 28
    .line 29
    iput-object p1, p0, Lcom/dsh/mobile/VoiceStreamSession;->rolling:Ljava/util/ArrayList;

    .line 30
    .line 31
    new-instance p1, Ljava/lang/StringBuilder;

    .line 32
    .line 33
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object p1, p0, Lcom/dsh/mobile/VoiceStreamSession;->finalText:Ljava/lang/StringBuilder;

    .line 37
    .line 38
    const-string p1, ""

    .line 39
    .line 40
    iput-object p1, p0, Lcom/dsh/mobile/VoiceStreamSession;->lastPartialText:Ljava/lang/String;

    .line 41
    .line 42
    return-void
.end method


# virtual methods
.method public final getFinalText$com_dsh_mobile_app_directRelease()Ljava/lang/StringBuilder;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceStreamSession;->finalText:Ljava/lang/StringBuilder;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceStreamSession;->id:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLang()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceStreamSession;->lang:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLastPartialAt$com_dsh_mobile_app_directRelease()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/VoiceStreamSession;->lastPartialAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getLastPartialText$com_dsh_mobile_app_directRelease()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceStreamSession;->lastPartialText:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnline$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceStreamSession;->online:Lcom/k2fsa/sherpa/onnx/OnlineRecognizer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnlineStream$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/OnlineStream;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceStreamSession;->onlineStream:Lcom/k2fsa/sherpa/onnx/OnlineStream;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPunctuate()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/VoiceStreamSession;->punctuate:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getRecognizer$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceStreamSession;->recognizer:Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRolling$com_dsh_mobile_app_directRelease()Ljava/util/ArrayList;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/ArrayList<",
            "Ljava/lang/Float;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceStreamSession;->rolling:Ljava/util/ArrayList;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getVad$com_dsh_mobile_app_directRelease()Lcom/k2fsa/sherpa/onnx/Vad;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceStreamSession;->vad:Lcom/k2fsa/sherpa/onnx/Vad;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setLastPartialAt$com_dsh_mobile_app_directRelease(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/VoiceStreamSession;->lastPartialAt:J

    .line 2
    .line 3
    return-void
.end method

.method public final setLastPartialText$com_dsh_mobile_app_directRelease(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/VoiceStreamSession;->lastPartialText:Ljava/lang/String;

    .line 5
    .line 6
    return-void
.end method
