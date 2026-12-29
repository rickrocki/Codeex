.class public final synthetic Lx80;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/media/MediaPlayer$OnCompletionListener;


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lx80;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Lx80;->b:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final onCompletion(Landroid/media/MediaPlayer;)V
    .locals 1

    .line 1
    iget-byte v0, p0, Lx80;->a:B

    .line 2
    .line 3
    iget-object p0, p0, Lx80;->b:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lcom/dsh/mobile/SpeakModule;

    .line 9
    .line 10
    invoke-static {p0, p1}, Lcom/dsh/mobile/SpeakModule;->h(Lcom/dsh/mobile/SpeakModule;Landroid/media/MediaPlayer;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    check-cast p0, Lcom/dsh/mobile/MediaPlayerActivity;

    .line 15
    .line 16
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity;->p(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :pswitch_1
    check-cast p0, Lcom/dsh/mobile/DSHVoiceNoteModule;

    .line 21
    .line 22
    invoke-static {p0, p1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->f(Lcom/dsh/mobile/DSHVoiceNoteModule;Landroid/media/MediaPlayer;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    nop

    .line 27
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
