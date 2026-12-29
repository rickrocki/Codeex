.class public final synthetic Lfe0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/devsupport/interfaces/DevOptionHandler;


# instance fields
.field public final synthetic a:Lcom/facebook/react/modules/debug/DevSettingsModule;

.field public final synthetic b:Ljava/lang/String;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/modules/debug/DevSettingsModule;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lfe0;->a:Lcom/facebook/react/modules/debug/DevSettingsModule;

    .line 5
    .line 6
    iput-object p2, p0, Lfe0;->b:Ljava/lang/String;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final onOptionSelected()V
    .locals 1

    .line 1
    iget-object v0, p0, Lfe0;->a:Lcom/facebook/react/modules/debug/DevSettingsModule;

    .line 2
    .line 3
    iget-object p0, p0, Lfe0;->b:Ljava/lang/String;

    .line 4
    .line 5
    invoke-static {v0, p0}, Lcom/facebook/react/modules/debug/DevSettingsModule;->b(Lcom/facebook/react/modules/debug/DevSettingsModule;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method
