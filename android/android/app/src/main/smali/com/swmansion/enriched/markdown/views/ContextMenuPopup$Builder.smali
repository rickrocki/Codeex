.class public final Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Builder"
.end annotation


# instance fields
.field private final items:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;->items:Ljava/util/List;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final getItems$com_dsh_mobile_react_native_enriched_markdown_release()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;->items:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final item(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;Ljava/lang/String;Lsy0;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;",
            "Ljava/lang/String;",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;->items:Ljava/util/List;

    .line 11
    .line 12
    new-instance v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;

    .line 13
    .line 14
    invoke-direct {v0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;-><init>(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;Ljava/lang/String;Lsy0;)V

    .line 15
    .line 16
    .line 17
    invoke-interface {p0, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    return-void
.end method
