.class public final Lcom/op/sqlite/OPSQLiteBridge;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lcom/op/sqlite/OPSQLiteBridge;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/op/sqlite/OPSQLiteBridge;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/op/sqlite/OPSQLiteBridge;->a:Lcom/op/sqlite/OPSQLiteBridge;

    .line 7
    .line 8
    return-void
.end method

.method private final native clearStateNativeJsi(J)V
.end method

.method private final native installNativeJsi(JLcom/facebook/react/turbomodule/core/CallInvokerHolderImpl;Ljava/lang/String;)J
.end method


# virtual methods
.method public final a(Lcom/facebook/react/bridge/ReactApplicationContext;)J
    .locals 5

    .line 1
    invoke-virtual {p1}, Lcom/facebook/react/bridge/ReactContext;->getJavaScriptContextHolder()Lcom/facebook/react/bridge/JavaScriptContextHolder;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0}, Lcom/facebook/react/bridge/JavaScriptContextHolder;->get()J

    .line 9
    .line 10
    .line 11
    move-result-wide v0

    .line 12
    invoke-virtual {p1}, Lcom/facebook/react/bridge/ReactContext;->getCatalystInstance()Lcom/facebook/react/bridge/CatalystInstance;

    .line 13
    .line 14
    .line 15
    move-result-object v2

    .line 16
    invoke-interface {v2}, Lcom/facebook/react/bridge/CatalystInstance;->getJSCallInvokerHolder()Lcom/facebook/react/turbomodule/core/interfaces/CallInvokerHolder;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    check-cast v2, Lcom/facebook/react/turbomodule/core/CallInvokerHolderImpl;

    .line 24
    .line 25
    const-string v3, "defaultDatabase"

    .line 26
    .line 27
    invoke-virtual {p1, v3}, Landroid/content/Context;->getDatabasePath(Ljava/lang/String;)Ljava/io/File;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    invoke-virtual {p1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    const-string v4, ""

    .line 39
    .line 40
    invoke-static {p1, v3, v4}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    invoke-direct {p0, v0, v1, v2, p1}, Lcom/op/sqlite/OPSQLiteBridge;->installNativeJsi(JLcom/facebook/react/turbomodule/core/CallInvokerHolderImpl;Ljava/lang/String;)J

    .line 45
    .line 46
    .line 47
    move-result-wide p0

    .line 48
    return-wide p0
.end method

.method public final b(J)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/op/sqlite/OPSQLiteBridge;->clearStateNativeJsi(J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method
