.class public final Lrv1;
.super Landroid/net/ConnectivityManager$NetworkCallback;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:Lsv1;


# direct methods
.method public constructor <init>(Lsv1;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lrv1;->a:Lsv1;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/net/ConnectivityManager$NetworkCallback;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final onAvailable(Landroid/net/Network;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lrv1;->a:Lsv1;

    .line 2
    .line 3
    iput-object p1, p0, Lsv1;->k:Landroid/net/Network;

    .line 4
    .line 5
    const/16 p1, 0xfa

    .line 6
    .line 7
    invoke-virtual {p0, p1}, Lsv1;->d(I)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final onCapabilitiesChanged(Landroid/net/Network;Landroid/net/NetworkCapabilities;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lrv1;->a:Lsv1;

    .line 2
    .line 3
    iput-object p1, p0, Lsv1;->k:Landroid/net/Network;

    .line 4
    .line 5
    iput-object p2, p0, Lsv1;->l:Landroid/net/NetworkCapabilities;

    .line 6
    .line 7
    invoke-virtual {p0}, Lsv1;->e()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final onLinkPropertiesChanged(Landroid/net/Network;Landroid/net/LinkProperties;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lrv1;->a:Lsv1;

    .line 2
    .line 3
    iget-object p2, p0, Lsv1;->k:Landroid/net/Network;

    .line 4
    .line 5
    if-eqz p2, :cond_0

    .line 6
    .line 7
    iput-object p1, p0, Lsv1;->k:Landroid/net/Network;

    .line 8
    .line 9
    :cond_0
    const/16 p1, 0xfa

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lsv1;->d(I)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final onLosing(Landroid/net/Network;I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lrv1;->a:Lsv1;

    .line 2
    .line 3
    iput-object p1, p0, Lsv1;->k:Landroid/net/Network;

    .line 4
    .line 5
    invoke-virtual {p0}, Lsv1;->e()V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final onLost(Landroid/net/Network;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lrv1;->a:Lsv1;

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    iput-object p1, p0, Lsv1;->k:Landroid/net/Network;

    .line 5
    .line 6
    iput-object p1, p0, Lsv1;->l:Landroid/net/NetworkCapabilities;

    .line 7
    .line 8
    invoke-virtual {p0}, Lsv1;->e()V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final onUnavailable()V
    .locals 1

    .line 1
    iget-object p0, p0, Lrv1;->a:Lsv1;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    iput-object v0, p0, Lsv1;->k:Landroid/net/Network;

    .line 5
    .line 6
    iput-object v0, p0, Lsv1;->l:Landroid/net/NetworkCapabilities;

    .line 7
    .line 8
    invoke-virtual {p0}, Lsv1;->e()V

    .line 9
    .line 10
    .line 11
    return-void
.end method
