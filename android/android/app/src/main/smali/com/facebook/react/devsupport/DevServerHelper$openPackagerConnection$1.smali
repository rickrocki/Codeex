.class public final Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1;
.super Landroid/os/AsyncTask;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/devsupport/DevServerHelper;->openPackagerConnection(Ljava/lang/String;Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Landroid/os/AsyncTask<",
        "Ljava/lang/Void;",
        "Ljava/lang/Void;",
        "Ljava/lang/Void;",
        ">;"
    }
.end annotation


# instance fields
.field final synthetic $clientId:Ljava/lang/String;

.field final synthetic $commandListener:Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;

.field final synthetic this$0:Lcom/facebook/react/devsupport/DevServerHelper;


# direct methods
.method public constructor <init>(Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;Ljava/lang/String;Lcom/facebook/react/devsupport/DevServerHelper;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1;->$commandListener:Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1;->$clientId:Ljava/lang/String;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1;->this$0:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 6
    .line 7
    invoke-direct {p0}, Landroid/os/AsyncTask;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public bridge synthetic doInBackground([Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 84
    check-cast p1, [Ljava/lang/Void;

    invoke-virtual {p0, p1}, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1;->doInBackground([Ljava/lang/Void;)Ljava/lang/Void;

    move-result-object p0

    return-object p0
.end method

.method public varargs doInBackground([Ljava/lang/Void;)Ljava/lang/Void;
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 5
    .line 6
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 7
    .line 8
    .line 9
    new-instance v0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1$doInBackground$1;

    .line 10
    .line 11
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1;->$commandListener:Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;

    .line 12
    .line 13
    invoke-direct {v0, v1}, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1$doInBackground$1;-><init>(Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;)V

    .line 14
    .line 15
    .line 16
    const-string v1, "reload"

    .line 17
    .line 18
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    new-instance v0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1$doInBackground$2;

    .line 22
    .line 23
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1;->$commandListener:Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;

    .line 24
    .line 25
    invoke-direct {v0, v1}, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1$doInBackground$2;-><init>(Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;)V

    .line 26
    .line 27
    .line 28
    const-string v1, "devMenu"

    .line 29
    .line 30
    invoke-interface {p1, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    iget-object v0, p0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1;->$commandListener:Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;

    .line 34
    .line 35
    invoke-interface {v0}, Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;->customCommandHandlers()Ljava/util/Map;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    if-eqz v0, :cond_0

    .line 40
    .line 41
    invoke-interface {p1, v0}, Ljava/util/Map;->putAll(Ljava/util/Map;)V

    .line 42
    .line 43
    .line 44
    :cond_0
    new-instance v0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1$doInBackground$onPackagerConnectedCallback$1;

    .line 45
    .line 46
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1;->$commandListener:Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;

    .line 47
    .line 48
    invoke-direct {v0, v1}, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1$doInBackground$onPackagerConnectedCallback$1;-><init>(Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;)V

    .line 49
    .line 50
    .line 51
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1;->$clientId:Ljava/lang/String;

    .line 52
    .line 53
    const/4 v2, 0x0

    .line 54
    if-eqz v1, :cond_1

    .line 55
    .line 56
    iget-object v1, p0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1;->this$0:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 57
    .line 58
    new-instance v3, Lcom/facebook/react/packagerconnection/JSPackagerClient;

    .line 59
    .line 60
    iget-object v4, p0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1;->$clientId:Ljava/lang/String;

    .line 61
    .line 62
    iget-object p0, p0, Lcom/facebook/react/devsupport/DevServerHelper$openPackagerConnection$1;->this$0:Lcom/facebook/react/devsupport/DevServerHelper;

    .line 63
    .line 64
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevServerHelper;->access$getPackagerConnectionSettings$p(Lcom/facebook/react/devsupport/DevServerHelper;)Lcom/facebook/react/packagerconnection/PackagerConnectionSettings;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    invoke-direct {v3, v4, p0, p1, v0}, Lcom/facebook/react/packagerconnection/JSPackagerClient;-><init>(Ljava/lang/String;Lcom/facebook/react/packagerconnection/PackagerConnectionSettings;Ljava/util/Map;Lcom/facebook/react/packagerconnection/ReconnectingWebSocket$ConnectionCallback;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v3}, Lcom/facebook/react/packagerconnection/JSPackagerClient;->init()V

    .line 72
    .line 73
    .line 74
    invoke-static {v1, v3}, Lcom/facebook/react/devsupport/DevServerHelper;->access$setPackagerClient$p(Lcom/facebook/react/devsupport/DevServerHelper;Lcom/facebook/react/packagerconnection/JSPackagerClient;)V

    .line 75
    .line 76
    .line 77
    return-object v2

    .line 78
    :cond_1
    const-string p0, "Required value was null."

    .line 79
    .line 80
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 81
    .line 82
    .line 83
    return-object v2
.end method
