.class public final synthetic Lt83;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:Lcom/dsh/mobile/VoiceOnDeviceModule;

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:D


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;D)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lt83;->W:Lcom/dsh/mobile/VoiceOnDeviceModule;

    .line 5
    .line 6
    iput-object p2, p0, Lt83;->X:Ljava/lang/String;

    .line 7
    .line 8
    iput-wide p3, p0, Lt83;->Y:D

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 3

    .line 1
    iget-object v0, p0, Lt83;->X:Ljava/lang/String;

    .line 2
    .line 3
    iget-wide v1, p0, Lt83;->Y:D

    .line 4
    .line 5
    iget-object p0, p0, Lt83;->W:Lcom/dsh/mobile/VoiceOnDeviceModule;

    .line 6
    .line 7
    invoke-static {p0, v0, v1, v2}, Lcom/dsh/mobile/VoiceOnDeviceModule;->f(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;D)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method
