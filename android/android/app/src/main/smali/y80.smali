.class public final synthetic Ly80;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/media/MediaPlayer$OnErrorListener;


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Ly80;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Ly80;->b:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final onError(Landroid/media/MediaPlayer;II)Z
    .locals 1

    .line 1
    iget-byte v0, p0, Ly80;->a:B

    .line 2
    .line 3
    iget-object p0, p0, Ly80;->b:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lcom/dsh/mobile/SpeakModule;

    .line 9
    .line 10
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/SpeakModule;->d(Lcom/dsh/mobile/SpeakModule;Landroid/media/MediaPlayer;II)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0

    .line 15
    :pswitch_0
    check-cast p0, Lcom/dsh/mobile/MediaPlayerActivity;

    .line 16
    .line 17
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/MediaPlayerActivity;->i(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/media/MediaPlayer;II)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    return p0

    .line 22
    :pswitch_1
    check-cast p0, Lcom/dsh/mobile/DSHVoiceNoteModule;

    .line 23
    .line 24
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/DSHVoiceNoteModule;->g(Lcom/dsh/mobile/DSHVoiceNoteModule;Landroid/media/MediaPlayer;II)Z

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    return p0

    .line 29
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
