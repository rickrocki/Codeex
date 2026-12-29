.class public final Lcom/dsh/mobile/ExtensionActivity$createReactActivityDelegate$1;
.super Lcom/facebook/react/defaults/DefaultReactActivityDelegate;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/ExtensionActivity;->createReactActivityDelegate()Lcom/facebook/react/ReactActivityDelegate;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/ExtensionActivity;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/ExtensionActivity;)V
    .locals 1

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/ExtensionActivity$createReactActivityDelegate$1;->this$0:Lcom/dsh/mobile/ExtensionActivity;

    .line 2
    .line 3
    const-string v0, "DshExtension"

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
    .locals 7

    .line 1
    sget-object v0, Lcom/dsh/mobile/ExtensionActivity;->Companion:Lcom/dsh/mobile/ExtensionActivity$Companion;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/dsh/mobile/ExtensionActivity$createReactActivityDelegate$1;->this$0:Lcom/dsh/mobile/ExtensionActivity;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/ExtensionActivity$Companion;->payloadOf$com_dsh_mobile_app_directRelease(Landroid/content/Intent;)Lorg/json/JSONObject;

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
    invoke-static {}, Lcom/dsh/mobile/ExtensionActivity;->access$getLAUNCH_KEYS$cp()[Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    array-length v2, v1

    .line 27
    const/4 v3, 0x0

    .line 28
    :goto_0
    if-ge v3, v2, :cond_2

    .line 29
    .line 30
    aget-object v4, v1, v3

    .line 31
    .line 32
    invoke-virtual {p0, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v5

    .line 36
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v5}, Ljava/lang/String;->length()I

    .line 40
    .line 41
    .line 42
    move-result v6

    .line 43
    if-lez v6, :cond_1

    .line 44
    .line 45
    invoke-virtual {v0, v4, v5}, Landroid/os/BaseBundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    :cond_1
    add-int/lit8 v3, v3, 0x1

    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_2
    return-object v0
.end method
