.class public final synthetic Lw80;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/dsh/mobile/DSHVoiceNoteModule;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/DSHVoiceNoteModule;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lw80;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lw80;->X:Lcom/dsh/mobile/DSHVoiceNoteModule;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 1

    .line 1
    iget-byte v0, p0, Lw80;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lw80;->X:Lcom/dsh/mobile/DSHVoiceNoteModule;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    invoke-static {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->a(Lcom/dsh/mobile/DSHVoiceNoteModule;)V

    .line 9
    .line 10
    .line 11
    return-void

    .line 12
    :pswitch_0
    invoke-static {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->e(Lcom/dsh/mobile/DSHVoiceNoteModule;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_1
    invoke-static {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->c(Lcom/dsh/mobile/DSHVoiceNoteModule;)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :pswitch_2
    invoke-static {p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->h(Lcom/dsh/mobile/DSHVoiceNoteModule;)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    nop

    .line 25
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
