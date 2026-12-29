.class public final synthetic Ls83;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/dsh/mobile/VoiceOnDeviceModule;

.field public final synthetic Y:Ljava/lang/String;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Ls83;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ls83;->X:Lcom/dsh/mobile/VoiceOnDeviceModule;

    .line 4
    .line 5
    iput-object p2, p0, Ls83;->Y:Ljava/lang/String;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Lcom/dsh/mobile/VoiceOnDeviceModule;B)V
    .locals 0

    .line 11
    iput-byte p3, p0, Ls83;->W:B

    iput-object p1, p0, Ls83;->Y:Ljava/lang/String;

    iput-object p2, p0, Ls83;->X:Lcom/dsh/mobile/VoiceOnDeviceModule;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Ls83;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Ls83;->Y:Ljava/lang/String;

    .line 4
    .line 5
    iget-object p0, p0, Ls83;->X:Lcom/dsh/mobile/VoiceOnDeviceModule;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, v1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->s(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0

    .line 15
    :pswitch_0
    invoke-static {p0, v1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->a(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :pswitch_1
    invoke-static {p0, v1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->c(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0

    .line 25
    :pswitch_2
    invoke-static {p0, v1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->b(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0

    .line 30
    :pswitch_3
    invoke-static {p0, v1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->h(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0

    .line 35
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
