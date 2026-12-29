.class public final synthetic Lha2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:Landroid/content/Context;

.field public final synthetic X:J

.field public final synthetic Y:Landroid/content/BroadcastReceiver$PendingResult;


# direct methods
.method public synthetic constructor <init>(Landroid/content/Context;JLandroid/content/BroadcastReceiver$PendingResult;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lha2;->W:Landroid/content/Context;

    .line 5
    .line 6
    iput-wide p2, p0, Lha2;->X:J

    .line 7
    .line 8
    iput-object p4, p0, Lha2;->Y:Landroid/content/BroadcastReceiver$PendingResult;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 3

    .line 1
    iget-wide v0, p0, Lha2;->X:J

    .line 2
    .line 3
    iget-object v2, p0, Lha2;->Y:Landroid/content/BroadcastReceiver$PendingResult;

    .line 4
    .line 5
    iget-object p0, p0, Lha2;->W:Landroid/content/Context;

    .line 6
    .line 7
    invoke-static {p0, v0, v1, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackgroundReceiver;->a(Landroid/content/Context;JLandroid/content/BroadcastReceiver$PendingResult;)Ln13;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method
