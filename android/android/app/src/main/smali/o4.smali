.class public final Lo4;
.super Landroid/content/BroadcastReceiver;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Z

.field public b:Ljava/lang/Boolean;

.field public final synthetic c:Lp4;


# direct methods
.method public constructor <init>(Lp4;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lo4;->c:Lp4;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/content/BroadcastReceiver;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 p1, 0x0

    .line 7
    iput-boolean p1, p0, Lo4;->a:Z

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final onReceive(Landroid/content/Context;Landroid/content/Intent;)V
    .locals 1

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    goto :goto_0

    .line 5
    :cond_0
    invoke-virtual {p2}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    :goto_0
    const-string p2, "com.amazon.tv.networkmonitor.INTERNET_DOWN"

    .line 10
    .line 11
    invoke-virtual {p2, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    move-result p2

    .line 15
    if-eqz p2, :cond_1

    .line 16
    .line 17
    const/4 p1, 0x0

    .line 18
    goto :goto_1

    .line 19
    :cond_1
    const-string p2, "com.amazon.tv.networkmonitor.INTERNET_UP"

    .line 20
    .line 21
    invoke-virtual {p2, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    if-eqz p1, :cond_3

    .line 26
    .line 27
    const/4 p1, 0x1

    .line 28
    :goto_1
    iget-object p2, p0, Lo4;->b:Ljava/lang/Boolean;

    .line 29
    .line 30
    if-eqz p2, :cond_2

    .line 31
    .line 32
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 33
    .line 34
    .line 35
    move-result p2

    .line 36
    if-eq p2, p1, :cond_3

    .line 37
    .line 38
    :cond_2
    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 39
    .line 40
    .line 41
    move-result-object p2

    .line 42
    iput-object p2, p0, Lo4;->b:Ljava/lang/Boolean;

    .line 43
    .line 44
    iget-object p0, p0, Lo4;->c:Lp4;

    .line 45
    .line 46
    iget-object p0, p0, Lp4;->Z:Ljava/lang/Object;

    .line 47
    .line 48
    check-cast p0, Lnv1;

    .line 49
    .line 50
    iget-object p0, p0, Lnv1;->a:Lsv1;

    .line 51
    .line 52
    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    iput-object p1, p0, Lp50;->i:Ljava/lang/Boolean;

    .line 57
    .line 58
    iget p1, p0, Lp50;->f:I

    .line 59
    .line 60
    iget p2, p0, Lp50;->g:I

    .line 61
    .line 62
    iget-boolean v0, p0, Lp50;->h:Z

    .line 63
    .line 64
    invoke-virtual {p0, p1, p2, v0}, Lp50;->c(IIZ)V

    .line 65
    .line 66
    .line 67
    :cond_3
    return-void
.end method
