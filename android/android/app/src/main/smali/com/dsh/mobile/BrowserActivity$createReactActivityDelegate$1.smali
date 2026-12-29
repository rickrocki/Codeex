.class public final Lcom/dsh/mobile/BrowserActivity$createReactActivityDelegate$1;
.super Lcom/facebook/react/defaults/DefaultReactActivityDelegate;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/BrowserActivity;->createReactActivityDelegate()Lcom/facebook/react/ReactActivityDelegate;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/BrowserActivity;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/BrowserActivity;)V
    .locals 1

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/BrowserActivity$createReactActivityDelegate$1;->this$0:Lcom/dsh/mobile/BrowserActivity;

    .line 2
    .line 3
    const-string v0, "DshBrowser"

    .line 4
    .line 5
    invoke-direct {p0, p1, v0}, Lcom/facebook/react/defaults/DefaultReactActivityDelegate;-><init>(Lcom/facebook/react/ReactActivity;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public getLaunchOptions()Landroid/os/Bundle;
    .locals 2

    .line 1
    sget-object v0, Lcom/dsh/mobile/BrowserActivity;->Companion:Lcom/dsh/mobile/BrowserActivity$Companion;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/dsh/mobile/BrowserActivity$createReactActivityDelegate$1;->this$0:Lcom/dsh/mobile/BrowserActivity;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/BrowserActivity$Companion;->urlOf$com_dsh_mobile_app_directRelease(Landroid/content/Intent;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    if-nez p0, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x0

    .line 16
    return-object p0

    .line 17
    :cond_0
    new-instance v0, Landroid/os/Bundle;

    .line 18
    .line 19
    invoke-direct {v0}, Landroid/os/Bundle;-><init>()V

    .line 20
    .line 21
    .line 22
    const-string v1, "url"

    .line 23
    .line 24
    invoke-virtual {v0, v1, p0}, Landroid/os/BaseBundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    return-object v0
.end method
