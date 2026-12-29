.class public final Lcom/dsh/mobile/QrScanActivity$onCreate$1;
.super Luy1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/QrScanActivity;->onCreate(Landroid/os/Bundle;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/QrScanActivity;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/QrScanActivity;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/QrScanActivity$onCreate$1;->this$0:Lcom/dsh/mobile/QrScanActivity;

    .line 2
    .line 3
    const/4 p1, 0x1

    .line 4
    invoke-direct {p0, p1}, Luy1;-><init>(Z)V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public handleOnBackPressed()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/QrScanActivity$onCreate$1;->this$0:Lcom/dsh/mobile/QrScanActivity;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/dsh/mobile/QrScanActivity;->access$finishCancelled(Lcom/dsh/mobile/QrScanActivity;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
