.class public final Lcom/dsh/mobile/QrScanModule$listener$1;
.super Lcom/facebook/react/bridge/BaseActivityEventListener;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/QrScanModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/QrScanModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/QrScanModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/QrScanModule$listener$1;->this$0:Lcom/dsh/mobile/QrScanModule;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/facebook/react/bridge/BaseActivityEventListener;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onActivityResult(Landroid/app/Activity;IILandroid/content/Intent;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/16 p1, 0x1326

    .line 5
    .line 6
    if-ne p2, p1, :cond_0

    .line 7
    .line 8
    iget-object p1, p0, Lcom/dsh/mobile/QrScanModule$listener$1;->this$0:Lcom/dsh/mobile/QrScanModule;

    .line 9
    .line 10
    invoke-static {p1}, Lcom/dsh/mobile/QrScanModule;->access$getPending$p(Lcom/dsh/mobile/QrScanModule;)Lcom/facebook/react/bridge/Promise;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    if-nez p1, :cond_1

    .line 15
    .line 16
    :cond_0
    return-void

    .line 17
    :cond_1
    iget-object p0, p0, Lcom/dsh/mobile/QrScanModule$listener$1;->this$0:Lcom/dsh/mobile/QrScanModule;

    .line 18
    .line 19
    const/4 p2, 0x0

    .line 20
    invoke-static {p0, p2}, Lcom/dsh/mobile/QrScanModule;->access$setPending$p(Lcom/dsh/mobile/QrScanModule;Lcom/facebook/react/bridge/Promise;)V

    .line 21
    .line 22
    .line 23
    const/4 p0, -0x1

    .line 24
    if-ne p3, p0, :cond_5

    .line 25
    .line 26
    if-eqz p4, :cond_2

    .line 27
    .line 28
    const-string p0, "value"

    .line 29
    .line 30
    invoke-virtual {p4, p0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p2

    .line 34
    :cond_2
    if-nez p2, :cond_3

    .line 35
    .line 36
    const-string p2, ""

    .line 37
    .line 38
    :cond_3
    invoke-static {p2}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 47
    .line 48
    .line 49
    move-result p2

    .line 50
    if-nez p2, :cond_4

    .line 51
    .line 52
    const-string p0, "qr_scan_failed"

    .line 53
    .line 54
    const-string p2, "\u6ca1\u8bfb\u5230\u4e8c\u7ef4\u7801\u5185\u5bb9"

    .line 55
    .line 56
    invoke-interface {p1, p0, p2}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    return-void

    .line 60
    :cond_4
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    return-void

    .line 64
    :cond_5
    if-eqz p4, :cond_6

    .line 65
    .line 66
    const-string p0, "error"

    .line 67
    .line 68
    invoke-virtual {p4, p0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    if-nez p0, :cond_7

    .line 73
    .line 74
    :cond_6
    const-string p0, "qr_cancelled"

    .line 75
    .line 76
    :cond_7
    if-eqz p4, :cond_8

    .line 77
    .line 78
    const-string p2, "message"

    .line 79
    .line 80
    invoke-virtual {p4, p2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object p2

    .line 84
    if-nez p2, :cond_9

    .line 85
    .line 86
    :cond_8
    const-string p2, "\u5df2\u53d6\u6d88"

    .line 87
    .line 88
    :cond_9
    invoke-interface {p1, p0, p2}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    return-void
.end method
