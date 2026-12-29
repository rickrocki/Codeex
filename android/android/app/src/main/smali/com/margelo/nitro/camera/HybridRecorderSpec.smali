.class public abstract Lcom/margelo/nitro/camera/HybridRecorderSpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridRecorderSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Lf91;

.field protected static final TAG:Ljava/lang/String; = "HybridRecorderSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lf91;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridRecorderSpec;->Companion:Lf91;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/core/HybridObject;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final startRecording_cxx(Lcom/margelo/nitro/camera/Func_void_std__string_RecordingFinishedReason;Lcom/margelo/nitro/camera/Func_void_std__exception_ptr;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;)Lcom/margelo/nitro/core/Promise;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/camera/Func_void_std__string_RecordingFinishedReason;",
            "Lcom/margelo/nitro/camera/Func_void_std__exception_ptr;",
            "Lcom/margelo/nitro/camera/Func_void;",
            "Lcom/margelo/nitro/camera/Func_void;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation

    .line 1
    const/4 v0, 0x0

    .line 2
    if-nez p3, :cond_0

    .line 3
    .line 4
    move-object p3, v0

    .line 5
    :cond_0
    if-nez p4, :cond_1

    .line 6
    .line 7
    move-object p4, v0

    .line 8
    :cond_1
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/margelo/nitro/camera/HybridRecorderSpec;->startRecording(Lkotlin/jvm/functions/Function2;Lkotlin/jvm/functions/Function1;Lsy0;Lsy0;)Lcom/margelo/nitro/core/Promise;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method


# virtual methods
.method public abstract cancelRecording()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public createCxxPart()Lcom/margelo/nitro/camera/HybridRecorderSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridRecorderSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridRecorderSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridRecorderSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridRecorderSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridRecorderSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract getFilePath()Ljava/lang/String;
.end method

.method public abstract getRecordedDuration()D
.end method

.method public abstract getRecordedFileSize()D
.end method

.method public abstract isPaused()Z
.end method

.method public abstract isRecording()Z
.end method

.method public abstract pauseRecording()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract resumeRecording()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract startRecording(Lkotlin/jvm/functions/Function2;Lkotlin/jvm/functions/Function1;Lsy0;Lsy0;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function2;",
            "Lkotlin/jvm/functions/Function1;",
            "Lsy0;",
            "Lsy0;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract stopRecording()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject Recorder]"

    .line 2
    .line 3
    return-object p0
.end method
