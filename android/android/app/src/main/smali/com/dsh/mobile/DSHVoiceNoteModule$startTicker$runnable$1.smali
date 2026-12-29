.class public final Lcom/dsh/mobile/DSHVoiceNoteModule$startTicker$runnable$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/DSHVoiceNoteModule;->startTicker()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/DSHVoiceNoteModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/DSHVoiceNoteModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule$startTicker$runnable$1;->this$0:Lcom/dsh/mobile/DSHVoiceNoteModule;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public run()V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule$startTicker$runnable$1;->this$0:Lcom/dsh/mobile/DSHVoiceNoteModule;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->access$getPlayer$p(Lcom/dsh/mobile/DSHVoiceNoteModule;)Landroid/media/MediaPlayer;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->isPlaying()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_1

    .line 14
    .line 15
    iget-object v1, p0, Lcom/dsh/mobile/DSHVoiceNoteModule$startTicker$runnable$1;->this$0:Lcom/dsh/mobile/DSHVoiceNoteModule;

    .line 16
    .line 17
    invoke-static {v1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->access$getLoadedPath$p(Lcom/dsh/mobile/DSHVoiceNoteModule;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    if-nez v2, :cond_0

    .line 22
    .line 23
    const-string v2, ""

    .line 24
    .line 25
    :cond_0
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->getCurrentPosition()I

    .line 26
    .line 27
    .line 28
    move-result v3

    .line 29
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->getDuration()I

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    const/4 v4, 0x1

    .line 34
    invoke-static {v1, v2, v4, v3, v0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->access$emit(Lcom/dsh/mobile/DSHVoiceNoteModule;Ljava/lang/String;ZII)V

    .line 35
    .line 36
    .line 37
    iget-object v0, p0, Lcom/dsh/mobile/DSHVoiceNoteModule$startTicker$runnable$1;->this$0:Lcom/dsh/mobile/DSHVoiceNoteModule;

    .line 38
    .line 39
    invoke-static {v0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->access$getMain$p(Lcom/dsh/mobile/DSHVoiceNoteModule;)Landroid/os/Handler;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    const-wide/16 v1, 0x96

    .line 44
    .line 45
    invoke-virtual {v0, p0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 46
    .line 47
    .line 48
    :cond_1
    return-void
.end method
