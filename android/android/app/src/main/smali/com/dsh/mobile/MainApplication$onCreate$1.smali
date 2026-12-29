.class public final Lcom/dsh/mobile/MainApplication$onCreate$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/modules/network/OkHttpClientFactory;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/MainApplication;->onCreate()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/MainApplication;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/MainApplication;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/MainApplication$onCreate$1;->this$0:Lcom/dsh/mobile/MainApplication;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public createNewNetworkModuleClient()Loy1;
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MainApplication$onCreate$1;->this$0:Lcom/dsh/mobile/MainApplication;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {p0}, Lcom/facebook/react/modules/network/OkHttpClientProvider;->createClientBuilder(Landroid/content/Context;)Lny1;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    new-instance v0, Lfg0;

    .line 15
    .line 16
    invoke-direct {v0}, Lfg0;-><init>()V

    .line 17
    .line 18
    .line 19
    const/16 v1, 0x400

    .line 20
    .line 21
    invoke-virtual {v0, v1}, Lfg0;->e(I)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v0, v1}, Lfg0;->f(I)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    iput-object v0, p0, Lny1;->a:Lfg0;

    .line 31
    .line 32
    new-instance v0, Loy1;

    .line 33
    .line 34
    invoke-direct {v0, p0}, Loy1;-><init>(Lny1;)V

    .line 35
    .line 36
    .line 37
    return-object v0
.end method
